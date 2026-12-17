// Experts text test - validates text corrections in About/Services sections
// Tests FR3: Content updates from Iryna

import { describe, it, before } from 'node:test';
import { JSDOM } from 'jsdom';
import fs from 'fs';
import path from 'path';
import assert from 'assert';

const testDir = path.resolve('./public');
const indexHtml = fs.readFileSync(path.join(testDir, 'index.html'), 'utf8');

describe('Experts section text corrections (FR3)', () => {
  let dom;
  let doc;

  before(() => {
    dom = new JSDOM(indexHtml);
    doc = dom.window.document;
  });

  it('About section mentions two professionals with 10+ years experience', () => {
    const aboutSection = doc.querySelector('#about');
    assert.ok(aboutSection);

    const aboutText = aboutSection.textContent;
    assert.ok(aboutText.includes('дві професіоналки'));
    assert.ok(aboutText.includes('10+ років досвіду'));
  });

  it('About section image alt mentions Iryna and Anna', () => {
    const aboutSection = doc.querySelector('#about');
    const img = aboutSection.querySelector('img');
    assert.ok(img);
    const alt = img.getAttribute('alt');
    assert.ok(alt.includes('Ірина'));
    assert.ok(alt.includes('Анна'));
  });

  it('No stale/outdated role mentions in About section', () => {
    const aboutSection = doc.querySelector('#about');
    const aboutText = aboutSection.textContent;

    const excludedNames = [
      'Олена', 'Олександр', 'Марія', 'Андрій', 'Наталія', 'Сергій',
      'Тетяна', 'Віктор', 'Юлія', 'Дмитро', 'Катя', 'Саша'
    ];

    excludedNames.forEach(name => {
      assert.ok(!aboutText.includes(name), `Should not contain ${name}`);
    });
  });

  it('Services section has correct pricing', () => {
    const servicesSection = doc.querySelector('#services');
    assert.ok(servicesSection);

    const servicesText = servicesSection.textContent;
    assert.ok(servicesText.includes('$100'));
    assert.ok(servicesText.includes('$200'));
    assert.ok(servicesText.includes('Від $50') || servicesText.includes('$50'));
    assert.ok(servicesText.includes('Включено'));
  });

  it('Services section does not reference removed team members', () => {
    const servicesSection = doc.querySelector('#services');
    const servicesText = servicesSection.textContent;

    const excludedNames = ['Олена', 'Олександр', 'Марія', 'Андрій', 'Наталія', 'Сергій'];

    excludedNames.forEach(name => {
      assert.ok(!servicesText.includes(name), `Services should not contain ${name}`);
    });
  });
});