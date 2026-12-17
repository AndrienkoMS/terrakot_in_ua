// Theme system test - validates dark/light theme toggle works correctly
// Tests FR2: theme toggle single source of truth in main.v2.js

import { describe, it, before } from 'node:test';
import { JSDOM } from 'jsdom';
import fs from 'fs';
import path from 'path';
import assert from 'assert';

const testDir = path.resolve('./public');
const indexHtml = fs.readFileSync(path.join(testDir, 'index.html'), 'utf8');
const workshopHtml = fs.readFileSync(path.join(testDir, 'uk-visa-workshop.html'), 'utf8');
const privacyHtml = fs.readFileSync(path.join(testDir, 'privacy.html'), 'utf8');
const termsHtml = fs.readFileSync(path.join(testDir, 'terms.html'), 'utf8');
const notFoundHtml = fs.readFileSync(path.join(testDir, '404.html'), 'utf8');
const thankYouHtml = fs.readFileSync(path.join(testDir, 'thank-you.html'), 'utf8');
const mainJs = fs.readFileSync(path.join(testDir, 'js', 'main.v2.js'), 'utf8');
const workshopJs = fs.readFileSync(path.join(testDir, 'js', 'uk-workshop.v2.js'), 'utf8');
const css = fs.readFileSync(path.join(testDir, 'css', 'style.v2.css'), 'utf8');

describe('Theme system (FR2)', () => {
  describe('main.v2.js - single source of truth', () => {
    it('contains theme toggle initialization logic', () => {
      assert.ok(mainJs.includes('initTheme'));
      assert.ok(mainJs.includes('updateThemeToggle'));
      assert.ok(mainJs.includes('toggleTheme'));
      assert.ok(mainJs.includes('localStorage.getItem(\'theme\')'));
      assert.ok(mainJs.includes('prefers-color-scheme'));
      assert.ok(mainJs.includes('data-theme'));
    });

    it('has theme toggle event listener', () => {
      assert.ok(mainJs.includes('themeToggle.addEventListener'));
      assert.ok(mainJs.includes('\'click\''));
    });

    it('has system preference listener', () => {
      assert.ok(mainJs.includes('matchMedia'));
      assert.ok(mainJs.includes('prefers-color-scheme'));
      assert.ok(mainJs.includes('addEventListener'));
    });
  });

  describe('uk-workshop.v2.js - no duplicate theme logic', () => {
    it('does NOT contain theme toggle initialization', () => {
      assert.ok(!workshopJs.includes('initTheme'));
      assert.ok(!workshopJs.includes('updateThemeToggle'));
      assert.ok(!workshopJs.includes('toggleTheme'));
      assert.ok(!workshopJs.includes('localStorage.getItem(\'theme\')'));
      assert.ok(!workshopJs.includes('prefers-color-scheme'));
      assert.ok(!workshopJs.includes('data-theme'));
    });

    it('does NOT have theme toggle event listener', () => {
      assert.ok(!workshopJs.includes('themeToggle.addEventListener'));
    });
  });

  describe('HTML pages - theme toggle button present', () => {
    const pages = [
      { name: 'index.html', html: indexHtml },
      { name: 'uk-visa-workshop.html', html: workshopHtml },
      { name: 'privacy.html', html: privacyHtml },
      { name: 'terms.html', html: termsHtml },
      { name: '404.html', html: notFoundHtml },
      { name: 'thank-you.html', html: thankYouHtml }
    ];

    pages.forEach(({ name, html }) => {
      describe(name, () => {
        let dom;
        let doc;

        before(() => {
          dom = new JSDOM(html);
          doc = dom.window.document;
        });

        it('has theme toggle button with correct attributes', () => {
          const themeToggle = doc.getElementById('theme-toggle');
          assert.ok(themeToggle, `${name}: Should have theme-toggle button`);
          assert.strictEqual(themeToggle.getAttribute('aria-label'), 'Перемикнути тему');
          assert.strictEqual(themeToggle.getAttribute('aria-pressed'), 'false');
        });

        it('theme toggle has both sun and moon icons', () => {
          const sunIcon = doc.querySelector('.theme-toggle__icon--sun');
          const moonIcon = doc.querySelector('.theme-toggle__icon--moon');
          assert.ok(sunIcon, `${name}: Should have sun icon`);
          assert.ok(moonIcon, `${name}: Should have moon icon`);
        });

        it('theme toggle icons are inline SVG', () => {
          const sunIcon = doc.querySelector('.theme-toggle__icon--sun');
          const moonIcon = doc.querySelector('.theme-toggle__icon--moon');

          assert.strictEqual(sunIcon.tagName.toLowerCase(), 'svg');
          assert.strictEqual(moonIcon.tagName.toLowerCase(), 'svg');
          assert.ok(sunIcon.hasAttribute('viewBox'));
          assert.ok(moonIcon.hasAttribute('viewBox'));
        });
      });
    });
  });

  describe('CSS - theme toggle styles', () => {
    it('has theme toggle button styles', () => {
      assert.ok(css.includes('.theme-toggle'));
      assert.ok(css.includes('theme-toggle__icon'));
      assert.ok(css.includes('theme-toggle__icon--sun'));
      assert.ok(css.includes('theme-toggle__icon--moon'));
    });

    it('has dark/light mode icon switching logic', () => {
      assert.ok(css.includes('[data-theme="dark"] .theme-toggle__icon--sun'));
      assert.ok(css.includes('[data-theme="dark"] .theme-toggle__icon--moon'));
      assert.ok(css.includes('display: block'));
      assert.ok(css.includes('display: none'));
    });

    it('has system preference fallback', () => {
      assert.ok(css.includes('@media (prefers-color-scheme: dark)'));
      assert.ok(css.includes(':root:not([data-theme="light"])'));
    });

    it('has theme toggle button dimensions and styling', () => {
      assert.ok(css.includes('width: 44px'));
      assert.ok(css.includes('height: 44px'));
      assert.ok(css.includes('border-radius: var(--radius-md)'));
      assert.ok(css.includes('background: var(--surface)'));
      assert.ok(css.includes('border: 1px solid var(--border)'));
    });
  });
});