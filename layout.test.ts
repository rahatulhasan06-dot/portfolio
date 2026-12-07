import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const styleCss = fs.readFileSync(path.join(__dirname, 'style.css'), 'utf-8');
const photoStyleCss = fs.readFileSync(path.join(__dirname, 'photo-style.css'), 'utf-8');
const photoScriptJs = fs.readFileSync(path.join(__dirname, 'photo-script.js'), 'utf-8');

test('style.css and photo-style.css have balanced comments and braces', () => {
  for (const [name, content] of [['style.css', styleCss], ['photo-style.css', photoStyleCss]]) {
    // Strip all valid /* ... */ comments and ensure no stray */ remains
    const stripped = content.replace(/\/\*[\s\S]*?\*\//g, '');
    assert.equal(stripped.includes('*/'), false, `${name} contains a stray closing comment token */`);
    assert.equal(stripped.includes('/*'), false, `${name} contains an unclosed comment token /*`);

    let braceDepth = 0;
    for (const ch of stripped) {
      if (ch === '{') braceDepth++;
      if (ch === '}') braceDepth--;
      assert.ok(braceDepth >= 0, `${name} has an unmatched closing brace`);
    }
    assert.equal(braceDepth, 0, `${name} has unbalanced curly braces (depth=${braceDepth})`);
  }
});

test('mobile breakpoints preserve PC layout patterns (1-col hero stack, 3-col mini-stats, side-by-side actions, single-row realm header)', () => {
  assert.ok(styleCss.includes('@media (max-width: 960px)'), '960px breakpoint exists in style.css');
  assert.ok(styleCss.includes('@media (max-width: 768px)'), '768px breakpoint exists in style.css');
  assert.ok(styleCss.includes('@media (max-width: 480px)'), '480px breakpoint exists in style.css');
  assert.ok(styleCss.includes('@media (max-width: 400px)'), '400px breakpoint exists in style.css');

  // Verify 400px breakpoint keeps 3-column mini-stats rack like PC
  const block400 = styleCss.slice(styleCss.indexOf('@media (max-width: 400px)'));
  assert.ok(
    block400.includes('grid-template-columns: repeat(3, 1fr)'),
    '400px breakpoint must preserve repeat(3, 1fr) for .mini-stats'
  );

  // Verify photo-style.css has mobile responsive rules for .realm-header--photo and .realm-tabs-bar--photo
  const photo768 = photoStyleCss.slice(photoStyleCss.indexOf('@media (max-width: 768px)'));
  assert.ok(
    photo768.includes('.realm-header--photo') && photo768.includes('.realm-tabs-bar--photo'),
    'photo-style.css 768px breakpoint must style .realm-header--photo and .realm-tabs-bar--photo'
  );
});

test('photo-script.js safely guards against missing #site-nav on realm pages', () => {
  assert.ok(
    photoScriptJs.includes('if (menuBtn && navLinks)'),
    'photo-script.js must guard menuBtn and navLinks before calling querySelectorAll'
  );
});

test('mobile hamburger menu drawer stacks above .nav-backdrop without blurring the screen', () => {
  const siteHeaderMatch = styleCss.match(/\.site-header\s*\{([^}]*)\}/);
  assert.ok(siteHeaderMatch, '.site-header rule must exist in style.css');
  const siteHeaderBody = siteHeaderMatch[1];

  const backdropMatch = styleCss.match(/\.nav-backdrop\s*\{([^}]*)\}/);
  assert.ok(backdropMatch, '.nav-backdrop rule must exist in style.css');
  const backdropBody = backdropMatch[1];

  const headerZ = Number(siteHeaderBody.match(/z-index:\s*(\d+)/)?.[1] ?? 0);
  const backdropZ = Number(backdropBody.match(/z-index:\s*(\d+)/)?.[1] ?? 0);

  assert.ok(
    headerZ > backdropZ,
    `.site-header z-index (${headerZ}) must be greater than .nav-backdrop z-index (${backdropZ}) so the menu drawer renders above the backdrop`
  );
  assert.equal(
    siteHeaderBody.includes('backdrop-filter'),
    false,
    '.site-header must not use backdrop-filter which traps position:fixed .nav-links inside the header box'
  );
  assert.equal(
    backdropBody.includes('backdrop-filter'),
    false,
    '.nav-backdrop must not blur the screen with backdrop-filter'
  );

  const photoBackdropMatch = photoStyleCss.match(/\.nav-backdrop\s*\{([^}]*)\}/);
  assert.ok(photoBackdropMatch, '.nav-backdrop rule must exist in photo-style.css');
  assert.equal(
    photoBackdropMatch[1].includes('backdrop-filter'),
    false,
    'photo-style.css .nav-backdrop must not apply backdrop-filter'
  );
});

