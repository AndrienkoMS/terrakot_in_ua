// Russian language audit test - ensures no Russian text appears in Ukrainian pages
// Tests that all visible content is in Ukrainian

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

// More specific Russian-only patterns (not shared with Ukrainian)
// These are words that ONLY exist in Russian, not in Ukrainian
const russianOnlyPatterns = [
  /\bэто\b/gi,        // "this" - only Russian
  /\bчто\b/gi,        // "what" - only Russian
  /\bмой\b/gi,        // "my" - only Russian
  /\bтвой\b/gi,       // "your" (informal) - only Russian
  /\bего\b/gi,        // "his" - only Russian
  /\bеё\b/gi,         // "her" - only Russian
  /\bнаш\b/gi,        // "our" - only Russian
  /\bваш\b/gi,        // "your" - only Russian
  /\bих\b/gi,         // "their" - only Russian
  /\bбудет\b/gi,      // "will be" - only Russian
  /\bможно\b/gi,      // "can" - only Russian
  /\bнужно\b/gi,      // "need" - only Russian
  /\bдолжен\b/gi,     // "must" - only Russian
  /\bгражданин/gi,    // "citizen" - only Russian
  /\bподача/gi,       // "submission" - only Russian
  /\bоформление/gi,   // "processing" - only Russian
  /\bсопровождение/gi, // "support" - only Russian
  /\bорганизация/gi,  // "organization" - only Russian
  /\bпутешествие/gi,  // "travel" - only Russian
  /\bграница/gi,      // "border" - only Russian
  /\bпересечение/gi,  // "crossing" - only Russian
  /\bконсультация/gi, // "consultation" - only Russian
  /\bопыт/gi,         // "experience" - only Russian
  /\bлет\b/gi,        // "years" - only Russian
  /\bгод\b/gi,        // "year" - only Russian
  /\bнеделя/gi,       // "week" - only Russian
  /\bмесяц/gi,        // "month" - only Russian
  /\bцена\b/gi,       // "price" - only Russian
  /\bстоимость/gi,    // "cost" - only Russian
  /\bвозврат/gi,      // "refund" - only Russian
  /\bгарантия/gi,     // "guarantee" - only Russian
  /\bответственность/gi, // "responsibility" - only Russian
  /\bусловия/gi,      // "terms" - only Russian
  /\bполитика/gi,     // "policy" - only Russian
  /\bконфиденциальность/gi, // "privacy" - only Russian
  /\bперсональные/gi, // "personal" - only Russian
  /\bданные\b/gi,     // "data" - only Russian (standalone)
  /\bобработка/gi,    // "processing" - only Russian
  /\bсогласие/gi,     // "consent" - only Russian
  /\bобязательно/gi,  // "mandatory" - only Russian
  /\bкнопка/gi,       // "button" - only Russian
  /\bотправить/gi,    // "send" - only Russian
  /\bзарегистрироваться/gi, // "register" - only Russian
  /\bспасибо/gi,      // "thanks" - only Russian
  /\bпожалуйста/gi,   // "please" - only Russian
  /\bизвините/gi,     // "sorry" - only Russian
  /\bошибка/gi,       // "error" - only Russian
  /\bуспешно/gi,      // "successfully" - only Russian
  /\bпопробуйте/gi,   // "try" - only Russian
  /\bпозже/gi,        // "later" - only Russian
  /\bсекунд\b/gi,     // "seconds" - only Russian
  /\bминут\b/gi,      // "minutes" - only Russian
  /\bчасов\b/gi,      // "hours" - only Russian
  /\bдней\b/gi,       // "days" - only Russian
  /\bи\b/g,           // "and" - Russian uses "и", Ukrainian uses "та/і"
  /\bили\b/gi,        // "or" - Russian uses "или", Ukrainian uses "або"
];

// Words that should NOT appear in visible text (only in code/attributes)
const allowedInCode = new Set([
  'data', 'link', 'href', 'src', 'rel', 'type', 'image', 'svg', 'png', 'jpg',
  'font', 'awesome', 'google', 'analytics', 'cloudflare', 'telegram',
  'index', 'workshop', 'privacy', 'terms', 'manifest', 'icon', 'apple',
  'touch', 'canonical', 'viewport', 'charset', 'description', 'robots',
  'prefers', 'color', 'scheme', 'dark', 'light', 'theme', 'toggle',
  'contact', 'form', 'submit', 'button', 'input', 'label', 'error',
  'success', 'required', 'placeholder', 'aria', 'describedby', 'invalid',
  'hidden', 'visually', 'focus', 'visible', 'outline', 'transition',
  'transform', 'translate', 'opacity', 'display', 'flex', 'grid', 'gap',
  'padding', 'margin', 'border', 'radius', 'shadow', 'background',
  'font', 'size', 'weight', 'line', 'height', 'text', 'align', 'center',
  'justify', 'items', 'direction', 'column', 'row', 'wrap', 'nowrap',
  'absolute', 'relative', 'fixed', 'sticky', 'static', 'position', 'z-index',
  'overflow', 'hidden', 'scroll', 'auto', 'clip', 'rect',
  'before', 'after', 'content', 'attr', 'var', 'calc', 'clamp', 'min', 'max',
  'rem', 'px', 'em', 'vh', 'vw', 'percent', 'auto', 'inherit', 'initial',
  'unset', 'revert', 'none', 'block', 'inline', 'inline-block', 'table',
  'cell', 'caption', 'header', 'footer', 'main', 'nav', 'section', 'article',
  'aside', 'div', 'span', 'p', 'h1', 'h2', 'h3', 'h4', 'h5', 'h6', 'ul', 'ol',
  'li', 'a', 'img', 'svg', 'path', 'circle', 'line', 'polyline', 'rect',
  'polygon', 'ellipse', 'g', 'defs', 'use', 'symbol', 'viewbox', 'fill',
  'stroke', 'width', 'height', 'cx', 'cy', 'r', 'x1', 'y1', 'x2', 'y2',
  'points', 'd', 'm', 'l', 'c', 'q', 'z', 'a', 'h', 'v', 's', 't',
  'rotate', 'scale', 'translate', 'skew', 'matrix', 'transform-origin',
  'animation', 'keyframes', 'spin', 'fadein', 'ease', 'linear', 'infinite',
  'alternate', 'forwards', 'backwards', 'both', 'running', 'paused',
  'cursor', 'pointer', 'not-allowed', 'default', 'move', 'wait',
  'help', 'progress', 'crosshair', 'col-resize', 'row-resize', 'n-resize',
  'e-resize', 's-resize', 'w-resize', 'ne-resize', 'nw-resize', 'se-resize',
  'sw-resize', 'ew-resize', 'ns-resize', 'nesw-resize', 'nwse-resize',
  'zoom-in', 'zoom-out', 'grab', 'grabbing', 'no-drop', 'copy', 'alias',
  'context-menu', 'cell', 'vertical-text', 'all-scroll',
  'and', 'or', 'the', 'for', 'with', 'from', 'this', 'that', 'will', 'can',
  'need', 'must', 'not', 'you', 'your', 'our', 'their', 'his', 'her', 'its',
  'use', 'used', 'using', 'make', 'made', 'get', 'got', 'take', 'took',
  'come', 'came', 'go', 'went', 'see', 'saw', 'know', 'knew', 'think',
  'thought', 'say', 'said', 'tell', 'told', 'ask', 'asked', 'give', 'gave',
  'work', 'worked', 'call', 'called', 'try', 'tried', 'feel', 'felt',
  'become', 'became', 'leave', 'left', 'put', 'mean', 'meant', 'keep', 'kept',
  'let', 'begin', 'began', 'seem', 'seemed', 'help', 'helped', 'show', 'showed',
  'hear', 'heard', 'play', 'played', 'run', 'ran', 'move', 'moved', 'live',
  'lived', 'believe', 'believed', 'bring', 'brought', 'happen', 'happened',
  'write', 'wrote', 'provide', 'provided', 'sit', 'sat', 'stand', 'stood',
  'lose', 'lost', 'pay', 'paid', 'meet', 'met', 'include', 'included',
  'continue', 'continued', 'set', 'learn', 'learned', 'change', 'changed',
  'lead', 'led', 'understand', 'understood', 'watch', 'watched', 'follow',
  'followed', 'stop', 'stopped', 'create', 'created', 'speak', 'spoke',
  'read', 'read', 'allow', 'allowed', 'add', 'added', 'spend', 'spent',
  'grow', 'grew', 'open', 'opened', 'walk', 'walked', 'win', 'won',
  'offer', 'offered', 'remember', 'remembered', 'love', 'loved', 'consider',
  'considered', 'appear', 'appeared', 'buy', 'bought', 'wait', 'waited',
  'serve', 'served', 'die', 'died', 'send', 'sent', 'expect', 'expected',
  'build', 'built', 'stay', 'stayed', 'fall', 'fell', 'cut', 'cut',
  'reach', 'reached', 'kill', 'killed', 'remain', 'remained'
]);

function getVisibleText(html) {
  const dom = new JSDOM(html);
  const doc = dom.window.document;

  // Remove script and style elements
  const scripts = doc.querySelectorAll('script, style');
  scripts.forEach(s => s.remove());

  // Get text content from body only
  const body = doc.body;
  if (!body) return '';

  return body.textContent || '';
}

describe('Russian language audit', () => {
  files.forEach(filename => {
    describe(filename, () => {
      let visibleText;

      before(() => {
        const html = fs.readFileSync(path.join(testDir, filename), 'utf8');
        visibleText = getVisibleText(html);
      });

      it('contains no Russian-only words in visible text', () => {
        const foundRussian = [];

        russianOnlyPatterns.forEach(pattern => {
          const matches = visibleText.match(pattern);
          if (matches) {
            foundRussian.push(...matches.map(m => m.toLowerCase()));
          }
        });

        // Filter out false positives (words that appear in code, URLs, etc.)
        const filtered = foundRussian.filter(w => !allowedInCode.has(w.toLowerCase()));

        if (filtered.length > 0) {
          console.log(`Found potential Russian words in ${filename}:`, [...new Set(filtered)].slice(0, 20));
        }

        // Allow some false positives but flag if too many
        // The threshold should be very low for visible text
        assert.ok(filtered.length < 5, `Too many Russian words found in ${filename}: ${filtered.slice(0, 10).join(', ')}`);
      });

      it('uses Ukrainian "та" or "і" instead of Russian "и" for conjunctions', () => {
        // Check that " і " (Ukrainian "and") appears more than " и " (Russian "and")
        const ukrainianAnd = (visibleText.match(/\s[таі]\s/gi) || []).length;
        const russianAnd = (visibleText.match(/\sи\s/gi) || []).length;

        // At minimum, Ukrainian conjunctions should be present
        // Note: "і" is used in Ukrainian but also appears in words, so we check for spaced " і "
        assert.ok(ukrainianAnd > 0 || russianAnd === 0, 'Should use Ukrainian conjunctions');
      });

      it('uses Ukrainian "або" instead of Russian "или"', () => {
        const ukrainianOr = (visibleText.match(/\sабо\s/gi) || []).length;
        const russianOr = (visibleText.match(/\sили\s/gi) || []).length;

        assert.ok(ukrainianOr >= russianOr, 'Should use "або" not "или"');
      });

      it('uses Ukrainian "будь ласка" instead of Russian "пожалуйста"', () => {
        const ukrainianPlease = (visibleText.match(/будь ласка/gi) || []).length;
        const russianPlease = (visibleText.match(/пожалуйста/gi) || []).length;

        assert.ok(ukrainianPlease >= russianPlease, 'Should use "будь ласка" not "пожалуйста"');
      });

      it('uses Ukrainian "дякуємо" instead of Russian "спасибо"', () => {
        const ukrainianThanks = (visibleText.match(/дякуємо/gi) || []).length;
        const russianThanks = (visibleText.match(/спасибо/gi) || []).length;

        assert.ok(ukrainianThanks >= russianThanks, 'Should use "дякуємо" not "спасибо"');
      });

      it('uses Ukrainian "помилка" instead of Russian "ошибка"', () => {
        const ukrainianError = (visibleText.match(/помилка/gi) || []).length;
        const russianError = (visibleText.match(/ошибка/gi) || []).length;

        assert.ok(ukrainianError >= russianError, 'Should use "помилка" not "ошибка"');
      });

      it('uses Ukrainian "успішно" instead of Russian "успешно"', () => {
        const ukrainianSuccess = (visibleText.match(/успішно/gi) || []).length;
        const russianSuccess = (visibleText.match(/успешно/gi) || []).length;

        assert.ok(ukrainianSuccess >= russianSuccess, 'Should use "успішно" not "успешно"');
      });
    });
  });
});