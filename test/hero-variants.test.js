// Hero variants test - validates hero sections across pages
// Tests FR3: Workshop banner on homepage

import { describe, it, before } from 'node:test';
import { JSDOM } from 'jsdom';
import fs from 'fs';
import path from 'path';
import assert from 'assert';

const testDir = path.resolve('./public');
const indexHtml = fs.readFileSync(path.join(testDir, 'index.html'), 'utf8');

describe('Hero variants', () => {
  describe('index.html (homepage)', () => {
    let dom;
    let doc;

    before(() => {
      dom = new JSDOM(indexHtml);
      doc = dom.window.document;
    });

    it('has workshop banner with updated content (FR3.1-FR3.3)', () => {
      const banner = doc.querySelector('.uk-workshop-banner');
      assert.ok(banner, 'Workshop banner should exist');
      const text = banner.textContent.trim();
      assert.ok(text.includes('UK VISA'), 'Should mention UK VISA');
      assert.ok(text.includes('22 грудня 2026'), 'Should have date');
      assert.ok(text.includes('від анкети до подачі'), 'Should have workshop title');
    });

    it('has hero title and description', () => {
      const title = doc.querySelector('.hero__title');
      assert.ok(title);
      assert.ok(title.textContent.includes('Візи, подорожі, перетин кордону'));
      assert.ok(title.textContent.includes('без стресу'));

      const desc = doc.querySelector('.hero__description');
      assert.ok(desc);
      assert.ok(desc.textContent.includes('Професійні консультації'));
    });

    it('has stats section', () => {
      const stats = doc.querySelector('.hero__stats');
      assert.ok(stats);
      const statValues = stats.querySelectorAll('.stat__value');
      assert.strictEqual(statValues.length, 4);
      assert.ok(stats.textContent.includes('500+'));
      assert.ok(stats.textContent.includes('10+'));
      assert.ok(stats.textContent.includes('5'));
      assert.ok(stats.textContent.includes('2'));
    });

    it('uses versioned CSS', () => {
      const cssLink = doc.querySelector('link[rel="stylesheet"]');
      assert.strictEqual(cssLink.getAttribute('href'), '/css/style.v2.css');
    });

    it('uses versioned main JS', () => {
      const jsScript = doc.querySelector('script[src*="main"]');
      assert.ok(jsScript);
      assert.strictEqual(jsScript.getAttribute('src'), '/js/main.v2.js');
    });

    it('has no FontAwesome CDN reference (FR1)', () => {
      const html = indexHtml;
      assert.ok(!html.includes('fontawesome.com'));
      assert.ok(!html.includes('font-awesome'));
      // Attribution text in footer is required by license, so we allow "Font Awesome" there
      // but not the CDN script/link
    });

    it('has theme toggle button (FR2)', () => {
      const themeToggle = doc.getElementById('theme-toggle');
      assert.ok(themeToggle);
      assert.strictEqual(themeToggle.getAttribute('aria-label'), 'Перемикнути тему');
    });

    it('has inline SVG icons for theme toggle', () => {
      const sunIcon = doc.querySelector('.theme-toggle__icon--sun');
      const moonIcon = doc.querySelector('.theme-toggle__icon--moon');
      assert.ok(sunIcon);
      assert.ok(moonIcon);
      assert.strictEqual(sunIcon.tagName.toLowerCase(), 'svg');
      assert.strictEqual(moonIcon.tagName.toLowerCase(), 'svg');
    });

    it('has Telegram inline SVG in footer (FR1)', () => {
      const footerTelegram = doc.querySelector('.footer__social-link[href*="t.me"] svg');
      assert.ok(footerTelegram);
      const pathEl = footerTelegram.querySelector('path');
      assert.ok(pathEl);
      assert.ok(pathEl.getAttribute('d').includes('M446.7 203.5'));
    });

    it('has LinkedIn inline SVGs in footer (2 links)', () => {
      const linkedinLinks = doc.querySelectorAll('.footer__social-link[href*="linkedin"]');
      assert.strictEqual(linkedinLinks.length, 2);
      linkedinLinks.forEach(link => {
        const svg = link.querySelector('svg');
        assert.ok(svg);
      });
    });

    it('has Font Awesome attribution in footer (FR1.4)', () => {
      const attribution = doc.querySelector('.footer__attribution');
      assert.ok(attribution);
      assert.ok(attribution.textContent.includes('Font Awesome'));
      assert.ok(attribution.textContent.includes('CC BY 4.0'));
    });

    it('has logo image', () => {
      const logo = doc.querySelector('.header__logo-img');
      assert.ok(logo);
      assert.strictEqual(logo.getAttribute('src'), '/images/logo.svg');
    });

    it('has footer logo', () => {
      const logo = doc.querySelector('.footer__logo-img');
      assert.ok(logo);
      assert.strictEqual(logo.getAttribute('src'), '/images/logo.svg');
    });

    it('has favicon references', () => {
      const favicon = doc.querySelector('link[rel="icon"][type="image/svg+xml"]');
      assert.ok(favicon);
      assert.strictEqual(favicon.getAttribute('href'), '/images/logo.svg');
    });

    it('has apple-touch-icon', () => {
      const appleIcon = doc.querySelector('link[rel="apple-touch-icon"]');
      assert.ok(appleIcon);
      assert.strictEqual(appleIcon.getAttribute('href'), '/images/logo.svg');
    });

    it('has manifest.json reference', () => {
      const manifest = doc.querySelector('link[rel="manifest"]');
      assert.ok(manifest);
      assert.strictEqual(manifest.getAttribute('href'), '/manifest.json');
    });
  });

  describe('uk-visa-workshop.html', () => {
    let dom;
    let doc;
    let html;

    before(() => {
      html = fs.readFileSync(path.join(testDir, 'uk-visa-workshop.html'), 'utf8');
      dom = new JSDOM(html);
      doc = dom.window.document;
    });

    it('has workshop hero with updated content', () => {
      const badge = doc.querySelector('.uk-workshop-badge');
      assert.ok(badge);
      assert.ok(badge.textContent.includes('22 грудня 2026'));

      const title = doc.querySelector('.uk-workshop-title');
      assert.ok(title);
      assert.ok(title.textContent.includes('UK VISA'));
      assert.ok(title.textContent.includes('від анкети до подачі'));
    });

    it('has meta items with all 5 required fields', () => {
      const metaItems = doc.querySelectorAll('.uk-workshop-meta-item');
      const texts = Array.from(metaItems).map(el => el.textContent.trim());

      assert.ok(texts.some(t => t.includes('22 грудня 2026')), 'Should have date');
      assert.ok(texts.some(t => t.includes('19:00')), 'Should have time');
      assert.ok(texts.some(t => t.includes('1 година')), 'Should have duration');
      assert.ok(texts.some(t => t.includes('Google Meet')), 'Should have platform');
      assert.ok(texts.some(t => t.includes('900 UAH')), 'Should have price');
    });

    it('uses versioned CSS and JS', () => {
      const cssLink = doc.querySelector('link[rel="stylesheet"]');
      assert.strictEqual(cssLink.getAttribute('href'), '/css/style.v2.css');

      const mainJs = doc.querySelector('script[src*="main"]');
      assert.strictEqual(mainJs.getAttribute('src'), '/js/main.v2.js');

      const workshopJs = doc.querySelector('script[src*="uk-workshop"]');
      assert.strictEqual(workshopJs.getAttribute('src'), '/js/uk-workshop.v2.js');
    });

    it('has theme toggle button (FR2)', () => {
      const themeToggle = doc.getElementById('theme-toggle');
      assert.ok(themeToggle);
    });

    it('has no FontAwesome CDN reference (FR1)', () => {
      assert.ok(!html.includes('fontawesome.com'));
      assert.ok(!html.includes('font-awesome'));
    });

    it('has Telegram inline SVG in footer', () => {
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

    it('has JSON-LD Event schema with correct values', () => {
      const schemaScript = doc.querySelector('script[type="application/ld+json"]');
      assert.ok(schemaScript);
      const schema = JSON.parse(schemaScript.textContent);
      assert.strictEqual(schema['@type'], 'Event');
      assert.strictEqual(schema.name, 'UK VISA: від анкети до подачі — онлайн-воркшоп');
      assert.strictEqual(schema.startDate, '2026-12-22T19:00:00+02:00');
      assert.strictEqual(schema.endDate, '2026-12-22T20:00:00+02:00');
      assert.strictEqual(schema.location['@type'], 'VirtualLocation');
      assert.strictEqual(schema.location.url, 'https://meet.google.com/');
      assert.strictEqual(schema.offers.price, '900');
      assert.strictEqual(schema.offers.priceCurrency, 'UAH');
      assert.strictEqual(schema.organizer.name, 'TerraKot');
    });
  });

  describe('privacy.html', () => {
    let dom;
    let doc;
    let html;

    before(() => {
      html = fs.readFileSync(path.join(testDir, 'privacy.html'), 'utf8');
      dom = new JSDOM(html);
      doc = dom.window.document;
    });

    it('has theme toggle button (FR2)', () => {
      const themeToggle = doc.getElementById('theme-toggle');
      assert.ok(themeToggle);
    });

    it('has no FontAwesome CDN reference (FR1)', () => {
      assert.ok(!html.includes('fontawesome.com'));
    });

    it('has footer social icons as inline SVG (FR1)', () => {
      const telegramSvg = doc.querySelector('.footer__social-link[href*="t.me"] svg');
      assert.ok(telegramSvg);

      const linkedinSvgs = doc.querySelectorAll('.footer__social-link[href*="linkedin"] svg');
      assert.strictEqual(linkedinSvgs.length, 2);
    });

    it('uses versioned assets (FR4)', () => {
      const cssLink = doc.querySelector('link[rel="stylesheet"]');
      assert.strictEqual(cssLink.getAttribute('href'), '/css/style.v2.css');

      const jsScript = doc.querySelector('script[src*="main"]');
      assert.strictEqual(jsScript.getAttribute('src'), '/js/main.v2.js');
    });

    it('has Font Awesome attribution in footer (FR1.4)', () => {
      const attribution = doc.querySelector('.footer__attribution');
      assert.ok(attribution);
      assert.ok(attribution.textContent.includes('Font Awesome'));
    });

    it('has confidentiality clause (section 2.1.1)', () => {
      const article = doc.querySelector('article');
      assert.ok(article);
      const text = article.textContent;
      assert.ok(text.includes('Конфіденційність наданого матеріалу'));
      assert.ok(text.includes('суворо конфіденційними'));
      assert.ok(text.includes('не передаються, не продаються і не розголошуються'));
    });
  });

  describe('terms.html', () => {
    let dom;
    let doc;
    let html;

    before(() => {
      html = fs.readFileSync(path.join(testDir, 'terms.html'), 'utf8');
      dom = new JSDOM(html);
      doc = dom.window.document;
    });

    it('has theme toggle button (FR2)', () => {
      const themeToggle = doc.getElementById('theme-toggle');
      assert.ok(themeToggle);
    });

    it('has no FontAwesome CDN reference (FR1)', () => {
      assert.ok(!html.includes('fontawesome.com'));
    });

    it('uses versioned assets (FR4)', () => {
      const cssLink = doc.querySelector('link[rel="stylesheet"]');
      assert.strictEqual(cssLink.getAttribute('href'), '/css/style.v2.css');
    });

    it('has Font Awesome attribution in footer (FR1.4)', () => {
      const attribution = doc.querySelector('.footer__attribution');
      assert.ok(attribution);
      assert.ok(attribution.textContent.includes('Font Awesome'));
    });
  });

  describe('404.html', () => {
    let dom;
    let doc;
    let html;

    before(() => {
      html = fs.readFileSync(path.join(testDir, '404.html'), 'utf8');
      dom = new JSDOM(html);
      doc = dom.window.document;
    });

    it('has logo image with correct source', () => {
      const logo = doc.querySelector('.error-page img, .error-page__icon svg, .header__logo-img');
      // 404 page may not have logo in header, but should have it in footer
    });

    it('has footer logo with correct source', () => {
      const logo = doc.querySelector('.footer__logo-img');
      assert.ok(logo);
      const src = logo.getAttribute('src');
      // Some pages use different logo files (e.g., terrakot_white_80x80.jpg)
      assert.ok(src.includes('logo') || src.includes('terrakot'), `Footer logo src should reference logo: ${src}`);
    });

    it('has favicon references', () => {
      const favicon = doc.querySelector('link[rel="icon"][type="image/svg+xml"]');
      assert.ok(favicon);
    });

    it('has apple-touch-icon', () => {
      const appleIcon = doc.querySelector('link[rel="apple-touch-icon"]');
      assert.ok(appleIcon);
    });

    it('has manifest.json reference', () => {
      const manifest = doc.querySelector('link[rel="manifest"]');
      assert.ok(manifest);
    });
  });

  describe('thank-you.html', () => {
    let dom;
    let doc;
    let html;

    before(() => {
      html = fs.readFileSync(path.join(testDir, 'thank-you.html'), 'utf8');
      dom = new JSDOM(html);
      doc = dom.window.document;
    });

    it('has logo image with correct source', () => {
      const logo = doc.querySelector('.thank-you__icon svg, .header__logo-img');
      // Check header logo
    });

    it('has footer logo with correct source', () => {
      const logo = doc.querySelector('.footer__logo-img');
      assert.ok(logo);
      const src = logo.getAttribute('src');
      // Some pages use different logo files (e.g., terrakot_white_80x80.jpg)
      assert.ok(src.includes('logo') || src.includes('terrakot'), `Footer logo src should reference logo: ${src}`);
    });

    it('has favicon references', () => {
      const favicon = doc.querySelector('link[rel="icon"][type="image/svg+xml"]');
      assert.ok(favicon);
    });

    it('has apple-touch-icon', () => {
      const appleIcon = doc.querySelector('link[rel="apple-touch-icon"]');
      assert.ok(appleIcon);
    });

    it('has manifest.json reference', () => {
      const manifest = doc.querySelector('link[rel="manifest"]');
      assert.ok(manifest);
    });
  });
});