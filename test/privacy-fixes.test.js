// Privacy & Terms pages fixes test
// Tests FR1, FR2, FR4 on privacy.html and terms.html

import { describe, it, before } from 'node:test';
import { JSDOM } from 'jsdom';
import fs from 'fs';
import path from 'path';
import assert from 'assert';

const testDir = path.resolve('./public');
const privacyHtml = fs.readFileSync(path.join(testDir, 'privacy.html'), 'utf8');
const termsHtml = fs.readFileSync(path.join(testDir, 'terms.html'), 'utf8');

describe('Privacy & Terms pages fixes', () => {
  describe('privacy.html', () => {
    let dom;
    let doc;

    before(() => {
      dom = new JSDOM(privacyHtml);
      doc = dom.window.document;
    });

    it('has theme toggle button (FR2)', () => {
      const themeToggle = doc.getElementById('theme-toggle');
      assert.ok(themeToggle);
      assert.strictEqual(themeToggle.getAttribute('aria-label'), 'Перемикнути тему');
    });

    it('has no FontAwesome CDN reference (FR1)', () => {
      assert.ok(!privacyHtml.includes('fontawesome.com'));
      assert.ok(!privacyHtml.includes('font-awesome'));
    });

    it('footer social icons are inline SVG (FR1)', () => {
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
      assert.ok(attribution.textContent.includes('CC BY 4.0'));
    });

    it('has confidentiality clause (section 2.1.1)', () => {
      const article = doc.querySelector('article');
      assert.ok(article);
      const text = article.textContent;
      assert.ok(text.includes('Конфіденційність наданого матеріалу'));
      assert.ok(text.includes('суворо конфіденційними'));
      assert.ok(text.includes('не передаються, не продаються і не розголошуються'));
    });

    it('has GDPR/ZUOPD rights section', () => {
      const article = doc.querySelector('article');
      const text = article.textContent;
      assert.ok(text.includes('Ваші права (за GDPR / ЗУОПД)'));
      assert.ok(text.includes('право бути забутим'));
    });

    it('has contact information', () => {
      const article = doc.querySelector('article');
      const text = article.textContent;
      assert.ok(text.includes('terrakot.ukraine@gmail.com'));
      assert.ok(text.includes('Telegram'));
    });
  });

  describe('terms.html', () => {
    let dom;
    let doc;

    before(() => {
      dom = new JSDOM(termsHtml);
      doc = dom.window.document;
    });

    it('has theme toggle button (FR2)', () => {
      const themeToggle = doc.getElementById('theme-toggle');
      assert.ok(themeToggle);
    });

    it('has no FontAwesome CDN reference (FR1)', () => {
      assert.ok(!termsHtml.includes('fontawesome.com'));
      assert.ok(!termsHtml.includes('font-awesome'));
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

    it('has terms content structure', () => {
      const article = doc.querySelector('article, main');
      assert.ok(article);
      const text = article.textContent;
      // Basic check that terms page has content
      assert.ok(text.length > 1000);
    });
  });
});