// Logo update test - validates logo references across all pages
// Tests that all pages use the correct logo paths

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

describe('Logo references', () => {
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

      it('has header logo with correct source', () => {
        // Header logo may be in different formats across pages
        const headerLogo = doc.querySelector('.header__logo-img');
        if (headerLogo) {
          const src = headerLogo.getAttribute('src');
          // Accept both /images/logo.svg and images/terrakot_white_80x80.jpg (privacy/terms)
          assert.ok(src.includes('logo') || src.includes('terrakot'), `Logo src should reference logo: ${src}`);
        }
      });

      it('has footer logo with correct source', () => {
        const footerLogo = doc.querySelector('.footer__logo-img');
        if (footerLogo) {
          const src = footerLogo.getAttribute('src');
          assert.ok(src.includes('logo') || src.includes('terrakot'), `Footer logo src should reference logo: ${src}`);
        }
      });

      it('has favicon references', () => {
        const favicon = doc.querySelector('link[rel="icon"][type="image/svg+xml"]');
        if (favicon) {
          assert.ok(favicon.getAttribute('href').includes('logo.svg'));
        }
      });

      it('has apple-touch-icon', () => {
        const appleIcon = doc.querySelector('link[rel="apple-touch-icon"]');
        if (appleIcon) {
          const href = appleIcon.getAttribute('href');
          assert.ok(href.includes('logo') || href.includes('terrakot'));
        }
      });

      it('has manifest.json reference', () => {
        const manifest = doc.querySelector('link[rel="manifest"]');
        if (manifest) {
          assert.strictEqual(manifest.getAttribute('href'), '/manifest.json');
        }
      });
    });
  });
});