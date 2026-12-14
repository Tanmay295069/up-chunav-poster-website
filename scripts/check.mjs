import assert from 'node:assert/strict';
import { readFile, stat } from 'node:fs/promises';
import { resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = fileURLToPath(new URL('../', import.meta.url));

async function exists(relPath) {
  const s = await stat(resolve(root, relPath));
  assert.ok(s.isFile(), `Expected file: ${relPath}`);
}

const requiredPublicAssets = [
  'public/assets/app-icon.png',
  'public/assets/favicon.png',
  'public/assets/up-chunav-logo-full.jpg',
  'public/assets/screenshot-parties.jpg',
  'public/assets/screenshot-posters.jpg',
  'public/assets/screenshot-profile.jpg',
  'public/assets/layer-backdrop.jpg',
  'public/assets/layer-accent.png',
  'public/privacy-policy.html',
  'public/terms-and-conditions.html',
];

for (const file of requiredPublicAssets) {
  await exists(file);
}

const siteData = await readFile(resolve(root, 'src/data/siteData.js'), 'utf8');
const hero = await readFile(resolve(root, 'src/components/Hero.jsx'), 'utf8');
const footer = await readFile(resolve(root, 'src/components/Footer.jsx'), 'utf8');
const modals = await readFile(resolve(root, 'src/components/Modals.jsx'), 'utf8');
const css = await readFile(resolve(root, 'src/styles/main.css'), 'utf8');
const app = await readFile(resolve(root, 'src/App.jsx'), 'utf8');

// Verify Coming Soon section and LegalModal popups are completely removed
await assert.rejects(stat(resolve(root, 'src/components/ComingSoon.jsx')));
assert.equal(app.includes('ComingSoon.jsx'), false, 'App must not import ComingSoon section');
assert.equal(app.includes('LegalModal'), false, 'App must not include LegalModal');
assert.equal(modals.includes('LegalModal'), false, 'Modals must not include LegalModal');
assert.equal(css.includes('download-section'), false, 'CSS must not retain download-section styles');
assert.equal(css.includes('modal-card--legal'), false, 'CSS must not retain legal modal styles');
assert.ok(footer.includes('id="contact"'), 'Footer must preserve #contact anchor target');
assert.ok(footer.includes('href="/privacy-policy"'), 'Footer must link directly to /privacy-policy');
assert.ok(footer.includes('href="/terms-and-conditions"'), 'Footer must link directly to /terms-and-conditions');
assert.equal(footer.includes('onOpenLegal'), false, 'Footer must not trigger legal popup');

// Verify core constraints
for (const text of [siteData, hero, footer]) {
  assert.equal(/sanatan/i.test(text), false, 'Must not contain Sanatan Daily text');
  assert.equal(/play\.google\.com/i.test(text), false, 'Must not contain fake Play Store links');
  assert.equal(/\.apk/i.test(text), false, 'Must not contain APK links');
  assert.equal(/mailto:|tel:/i.test(text), false, 'Must not invent contact links');
}

assert.ok(hero.includes('Create Your Own UP Chunav Posters.'), 'Hero headline missing');
assert.ok(hero.includes('Personalise political posters with your name and photo. Create and share in seconds.'), 'Hero description missing');
assert.ok(css.includes('aspect-ratio: 472 / 1024;'), 'Screenshot aspect ratio must be preserved');
assert.ok(app.includes('<MotionConfig reducedMotion="user">'), 'MotionConfig reducedMotion must be enabled');

console.log('All UP Chunav Poster checks passed!');
