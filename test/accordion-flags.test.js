// Accordion flags test - validates flag emoji rendering in accordion triggers
// Tests that flag emojis are properly displayed in the FAQ/Countries section

import { describe, it, before } from 'node:test';
import { JSDOM } from 'jsdom';
import fs from 'fs';
import path from 'path';
import assert from 'assert';

const testDir = path.resolve('./public');
const indexHtml = fs.readFileSync(path.join(testDir, 'index.html'), 'utf8');

describe('Accordion flag emoji rendering', () => {
  let dom;
  let doc;

  before(() => {
    dom = new JSDOM(indexHtml);
    doc = dom.window.document;
  });

  it('accordion triggers contain flag emojis', () => {
    const triggers = doc.querySelectorAll('.accordion__trigger span');
    assert.ok(triggers.length >= 5, 'Should have at least 5 accordion triggers');

    const texts = Array.from(triggers).map(t => t.textContent.trim());

    // Check for country flag emojis
    assert.ok(texts.some(t => t.includes('🇬🇧')), 'Should have UK flag');
    assert.ok(texts.some(t => t.includes('🇺🇸')), 'Should have USA flag');
    assert.ok(texts.some(t => t.includes('🇨🇦')), 'Should have Canada flag');
    assert.ok(texts.some(t => t.includes('🇸🇬')), 'Should have Singapore flag');
    assert.ok(texts.some(t => t.includes('🇪🇺')), 'Should have EU flag');
  });
});

describe('CSS accordion styles', () => {
  const cssPath = path.join(testDir, 'css', 'style.v2.css');
  const css = fs.readFileSync(cssPath, 'utf8');

  it('has accordion trigger styles', () => {
    assert.ok(css.includes('.accordion__trigger'));
    assert.ok(css.includes('justify-content: space-between'));
    assert.ok(css.includes('gap:'));
  });

  it('has flag emoji font-family in CSS', () => {
    // Check that the CSS includes the emoji font stack for accordion triggers
    assert.ok(css.includes('.accordion__trigger span'));
    assert.ok(css.includes('Apple Color Emoji'));
    assert.ok(css.includes('Segoe UI Emoji'));
    assert.ok(css.includes('Noto Color Emoji'));
    assert.ok(css.includes('Android Emoji'));
    assert.ok(css.includes('EmojiPresentation'));
  });

  it('has line-height and font-size for accordion triggers', () => {
    assert.ok(css.includes('line-height: 1.4'));
    assert.ok(css.includes('font-size: var(--text-base)'));
  });

  it('accordion trigger has flex display with align-items center', () => {
    assert.ok(css.includes('.accordion__trigger'));
    assert.ok(css.includes('display: flex'));
    assert.ok(css.includes('align-items: center'));
  });
});