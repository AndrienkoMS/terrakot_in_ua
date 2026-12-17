// Team removal test - validates that only Iryna and Anna are mentioned in the team section

import { describe, it, before } from 'node:test';
import { JSDOM } from 'jsdom';
import fs from 'fs';
import path from 'path';
import assert from 'assert';

const testDir = path.resolve('./public');
const indexHtml = fs.readFileSync(path.join(testDir, 'index.html'), 'utf8');

describe('Team member references', () => {
  let dom;
  let doc;

  before(() => {
    dom = new JSDOM(indexHtml);
    doc = dom.window.document;
  });

  it('About section only mentions Iryna and Anna', () => {
    const aboutSection = doc.querySelector('#about');
    assert.ok(aboutSection);

    const aboutText = aboutSection.textContent;

    // Names are in image alt text, so check for that
    const img = aboutSection.querySelector('img');
    assert.ok(img);
    const alt = img.getAttribute('alt') || '';
    assert.ok(alt.includes('Ірина'));
    assert.ok(alt.includes('Анна'));

    // Should NOT contain other team members in visible text
    const excludedNames = [
      'Олена', 'Олександр', 'Марія', 'Андрій', 'Наталія', 'Сергій',
      'Тетяна', 'Віктор', 'Юлія', 'Дмитро', 'Катя', 'Саша'
    ];

    excludedNames.forEach(name => {
      assert.ok(!aboutText.includes(name), `Should not contain ${name}`);
    });
  });

  it('Footer LinkedIn links only for Iryna and Anna', () => {
    const linkedinLinks = doc.querySelectorAll('.footer__social-link[href*="linkedin"]');
    assert.strictEqual(linkedinLinks.length, 2);

    const hrefs = Array.from(linkedinLinks).map(l => l.getAttribute('href'));
    assert.ok(hrefs.some(h => h.includes('irynakotliarenko')), 'Should have Iryna LinkedIn');
    assert.ok(hrefs.some(h => h.includes('anna-kotliarenko')), 'Should have Anna LinkedIn');
  });

  it('No stale team member photos or bios in About section', () => {
    const aboutSection = doc.querySelector('#about');
    const images = aboutSection.querySelectorAll('img');

    // Should only have Iryna's photo (and maybe Anna's)
    images.forEach(img => {
      const alt = img.getAttribute('alt') || '';
      const src = img.getAttribute('src') || '';
      // Allow only known team member images
      assert.ok(
        alt.toLowerCase().includes('ірина') || alt.toLowerCase().includes('анна') ||
        alt.toLowerCase().includes('iryna') || alt.toLowerCase().includes('anna') ||
        src.includes('iryna') || src.includes('anna'),
        `Image should be for Iryna or Anna: alt="${alt}" src="${src}"`
      );
    });
  });

  it('Services section doesn\'t reference removed team members', () => {
    const servicesSection = doc.querySelector('#services');
    if (servicesSection) {
      const servicesText = servicesSection.textContent;
      const excludedNames = ['Олена', 'Олександр', 'Марія', 'Андрій', 'Наталія', 'Сергій'];

      excludedNames.forEach(name => {
        assert.ok(!servicesText.includes(name), `Services should not contain ${name}`);
      });
    }
  });

  it('Contact section social links only for Iryna and Anna', () => {
    const contactLinkedinLinks = doc.querySelectorAll('.contact__social-link[href*="linkedin"]');
    assert.strictEqual(contactLinkedinLinks.length, 2);

    const hrefs = Array.from(contactLinkedinLinks).map(l => l.getAttribute('href'));
    assert.ok(hrefs.some(h => h.includes('irynakotliarenko')), 'Contact should have Iryna LinkedIn');
    assert.ok(hrefs.some(h => h.includes('anna-kotliarenko')), 'Contact should have Anna LinkedIn');
  });
});