// Test helpers - shared utilities for tests

import { JSDOM } from 'jsdom';
import fs from 'fs';
import path from 'path';

const testDir = path.resolve('./public');

/**
 * Load an HTML file and return JSDOM document
 */
export function loadHtml(filename) {
  const html = fs.readFileSync(path.join(testDir, filename), 'utf8');
  const dom = new JSDOM(html);
  return dom.window.document;
}

/**
 * Load CSS file
 */
export function loadCss(filename) {
  const cssPath = path.join(testDir, 'css', filename);
  return fs.readFileSync(cssPath, 'utf8');
}

/**
 * Load JS file
 */
export function loadJs(filename) {
  const jsPath = path.join(testDir, 'js', filename);
  return fs.readFileSync(jsPath, 'utf8');
}

/**
 * Check if element has inline SVG (not FontAwesome)
 */
export function hasInlineSvg(doc, selector) {
  const element = doc.querySelector(selector);
  if (!element) return false;

  const svg = element.querySelector('svg');
  return !!svg;
}

/**
 * Check if page has no FontAwesome references
 */
export function hasNoFontAwesome(doc) {
  const faLinks = doc.querySelectorAll('link[href*="fontawesome"]');
  const faScripts = doc.querySelectorAll('script[src*="fontawesome"]');
  const faIcons = doc.querySelectorAll('i[class*="fa-"]');

  return faLinks.length === 0 && faScripts.length === 0 && faIcons.length === 0;
}

/**
 * Check if page uses versioned assets
 */
export function usesVersionedAssets(doc) {
  const cssLink = doc.querySelector('link[rel="stylesheet"]');
  const mainJs = doc.querySelector('script[src*="main"]');
  const workshopJs = doc.querySelector('script[src*="uk-workshop"]');

  const checks = [];

  if (cssLink) {
    checks.push(cssLink.getAttribute('href') === '/css/style.v2.css');
  }

  if (mainJs) {
    checks.push(mainJs.getAttribute('src') === '/js/main.v2.js');
  }

  if (workshopJs) {
    checks.push(workshopJs.getAttribute('src') === '/js/uk-workshop.v2.js');
  }

  return checks.every(c => c);
}

/**
 * Get all text content from page
 */
export function getPageText(doc) {
  return doc.textContent || '';
}

/**
 * Check for Russian language patterns
 */
export function findRussianPatterns(text) {
  const patterns = [
    /\bэто\b/gi, /\bчто\b/gi, /\bмой\b/gi, /\bтвой\b/gi, /\bего\b/gi,
    /\bеё\b/gi, /\bнаш\b/gi, /\bваш\b/gi, /\bих\b/gi, /\bбудет\b/gi,
    /\bможно\b/gi, /\bнужно\b/gi, /\bдолжен\b/gi, /\bгражданин/gi,
    /\bподача/gi, /\bоформление/gi, /\bсопровождение/gi, /\bорганизация/gi,
    /\bпутешествие/gi, /\bграница/gi, /\bпересечение/gi, /\bконсультация/gi,
    /\bопыт/gi, /\bлет\b/gi, /\bгод\b/gi, /\bнеделя/gi, /\bмесяц/gi,
    /\bцена\b/gi, /\bстоимость/gi, /\bвозврат/gi, /\bгарантия/gi,
    /\bответственность/gi, /\bусловия/gi, /\bполитика/gi,
    /\bконфиденциальность/gi, /\bперсональные/gi, /\bданные/gi,
    /\bобработка/gi, /\bсогласие/gi, /\bобязательно/gi, /\bкнопка/gi,
    /\bотправить/gi, /\bзарегистрироваться/gi, /\bспасибо/gi,
    /\bпожалуйста/gi, /\bизвините/gi, /\bошибка/gi, /\bуспешно/gi,
    /\bпопробуйте/gi, /\bпозже/gi, /\bсекунд\b/gi, /\bминут\b/gi,
    /\bчасов\b/gi, /\bдней\b/gi, /\bи\b/g, /\bили\b/gi
  ];

  const found = [];
  patterns.forEach(pattern => {
    const matches = text.match(pattern);
    if (matches) {
      found.push(...matches);
    }
  });

  return found;
}

/**
 * Check for Ukrainian language patterns
 */
export function findUkrainianPatterns(text) {
  const patterns = [
    /\bта\b/gi, /\bі\b/gi, /\bабо\b/gi, /\bбудь ласка\b/gi,
    /\bдякуємо\b/gi, /\bпомилка\b/gi, /\bуспішно\b/gi,
    /\bспробуйте\b/gi, /\bпізніше\b/gi, /\bхвилин\b/gi,
    /\bгодин\b/gi, /\bднів\b/gi, /\bрік\b/gi, /\bроків\b/gi,
    /\bмісяць\b/gi, /\bтиждень\b/gi, /\bціна\b/gi, /\bвартість\b/gi,
    /\bповернення\b/gi, /\bгарантія\b/gi, /\bвідповідальність\b/gi,
    /\bумови\b/gi, /\bполітика\b/gi, /\bконфіденційність\b/gi,
    /\bперсональні\b/gi, /\bдані\b/gi, /\bобробка\b/gi, /\bзгода\b/gi,
    /\bобов'язково\b/gi, /\bкнопка\b/gi, /\bнадіслати\b/gi,
    /\bзареєструватися\b/gi, /\bвибачте\b/gi
  ];

  const found = [];
  patterns.forEach(pattern => {
    const matches = text.match(pattern);
    if (matches) {
      found.push(...matches);
    }
  });

  return found;
}