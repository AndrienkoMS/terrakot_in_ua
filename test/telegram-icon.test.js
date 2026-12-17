// Telegram icon test - validates inline SVG Telegram icons are used
// Tests FR1: FontAwesome replaced with inline SVG

import { describe, it, before } from 'node:test';
import { JSDOM } from 'jsdom';
import fs from 'fs';
import path from 'path';
import assert from 'assert';

const testDir = path.resolve('./public');
const files = [
  'index.html',
  'uk-visa-workshop.html',
  'privacy.html',
  'terms.html',
  '404.html',
  'thank-you.html'
];

describe('Telegram inline SVG icons (FR1)', () => {
  files.forEach(filename => {
    describe(filename, () => {
      let dom;
      let doc;
      let html;

      before(() => {
        html = fs.readFileSync(path.join(testDir, filename), 'utf8');
        dom = new JSDOM(html);
        doc = dom.window.document;
      });

      it('has no FontAwesome Telegram icon (<i class="fa-telegram">)', () => {
        const faTelegram = doc.querySelectorAll('i.fa-telegram, i[class*="fa-telegram"]');
        assert.strictEqual(faTelegram.length, 0);
      });

      it('has inline SVG Telegram icon in footer', () => {
        const footerTelegram = doc.querySelector('.footer__social-link[href*="t.me"] svg');
        assert.ok(footerTelegram);

        // Check it's the correct Telegram SVG path
        const pathEl = footerTelegram.querySelector('path');
        assert.ok(pathEl);
        assert.ok(pathEl.getAttribute('d').includes('M446.7 203.5'));
      });

      it('has inline SVG Telegram icon in contact section (if present)', () => {
        const contactTelegram = doc.querySelector('.contact__social-link[href*="t.me"] svg');
        if (contactTelegram) {
          const pathEl = contactTelegram.querySelector('path');
          assert.ok(pathEl);
          assert.ok(pathEl.getAttribute('d').includes('M446.7 203.5'));
        }
      });

      it('Telegram SVG has correct attributes', () => {
        const telegramSvgs = doc.querySelectorAll('svg[viewBox="0 0 448 512"]');
        let foundTelegram = false;

        telegramSvgs.forEach(svg => {
          const pathEl = svg.querySelector('path');
          if (pathEl && pathEl.getAttribute('d')?.includes('M446.7 203.5')) {
            foundTelegram = true;
            assert.strictEqual(svg.getAttribute('fill'), 'currentColor');
            assert.ok(svg.hasAttribute('aria-hidden'));
            assert.strictEqual(svg.getAttribute('aria-hidden'), 'true');
          }
        });

        assert.ok(foundTelegram, 'Should find Telegram SVG with correct path');
      });
    });
  });

  it('CSS has no FontAwesome rules', () => {
    const cssPath = path.join(testDir, 'css', 'style.v2.css');
    const css = fs.readFileSync(cssPath, 'utf8');

    assert.ok(!css.includes('.fa-telegram'));
    assert.ok(!css.includes('.fa-linkedin'));
    assert.ok(!css.includes('font-family: "Font Awesome'));
    assert.ok(!css.includes('FontAwesome'));
  });

  it('Footer has LinkedIn inline SVGs (not FontAwesome)', () => {
    files.forEach(filename => {
      const html = fs.readFileSync(path.join(testDir, filename), 'utf8');
      const dom = new JSDOM(html);
      const doc = dom.window.document;

      const linkedinSvgs = doc.querySelectorAll('.footer__social-link[href*="linkedin"] svg');
      assert.strictEqual(linkedinSvgs.length, 2, `${filename}: Should have 2 LinkedIn SVGs in footer`);

      linkedinSvgs.forEach(svg => {
        const pathEl = svg.querySelector('path');
        assert.ok(pathEl, `${filename}: LinkedIn SVG should have path`);
        assert.strictEqual(svg.getAttribute('fill'), 'currentColor');
        assert.ok(svg.hasAttribute('aria-hidden'));
      });
    });
  });
});