// The flat Norte Tokens: final sticker art, one SVG file each.
import { test, expect } from '@playwright/test';
import { readFile } from 'node:fs/promises';
import { DESTINATIONS } from '../public/portals/destinations.js';

// The flat Tokens are the ones the Destination block marks as stickers
const FLAT = DESTINATIONS.norte.tokens.filter((t) => t.kind === 'sticker').map((t) => t.src.match(/([^/]+)\.svg$/)[1]);
const file = (name) => new URL(`../public/portals/tokens/norte/${name}.svg`, import.meta.url);

test('Norte has 7 flat sticker Tokens', () => expect(FLAT).toHaveLength(7));

for (const name of FLAT) {
  test(`the ${name} sticker is final art, light, and in the shared sticker frame`, async () => {
    const svg = await readFile(file(name), 'utf8');
    expect(svg).not.toMatch(/stand-in/i);
    expect(Buffer.byteLength(svg)).toBeLessThan(30 * 1024);
    expect(svg).toMatch(/<svg[^>]*viewBox="0 0 100 100"/);
    expect(svg).toMatch(/class="sticker-edge"/); // the white die-cut border every sticker has
  });
}

// The 3D Tokens built so far: each its own module, following the createToken contract
const SOLID = DESTINATIONS.norte.tokens.filter((t) => t.kind === 'model' && t.src.endsWith('.js'));

test('the 3D Tokens built in code are the coin stack, compass, rocket and star mascot', () => {
  expect(SOLID.map((t) => t.name).sort()).toEqual(['coin stack', 'compass', 'rocket', 'star mascot']);
});

for (const { name, src } of SOLID) {
  test(`the ${name} 3D Token fits its 1-unit box and cleans up after itself`, async () => {
    const THREE = await import('three');
    const path = new URL(`../public/portals/tokens/norte/${src.split('/').pop()}`, import.meta.url);
    const { createToken } = await import(path.href);
    const token = createToken(THREE);
    const box = new THREE.Box3().setFromObject(token.object);
    // About 0.5 each way; a little slack for small bits sticking out (the compass's ring)
    for (const axis of ['x', 'y', 'z']) {
      expect(Math.max(-box.min[axis], box.max[axis])).toBeLessThanOrEqual(0.55);
    }
    token.update?.(16, { target: null, turn: 0, playing: false }); // Norte Tokens have no song: the flag is always false
    expect(() => token.dispose()).not.toThrow();
  });
}

test('opening the Reveal loads the 3D Tokens\' own code (compass, coin stack, rocket, star mascot)', async ({ page }) => {
  const errors = [];
  page.on('pageerror', (e) => errors.push(e.message));
  page.on('console', (m) => { if (m.type() === 'error' && !m.location().url.endsWith('/favicon.ico')) errors.push(m.text()); });
  const loaded = [];
  page.on('response', (r) => { if (/tokens\/norte\/[\w-]+\.js$/.test(r.url()) && r.ok()) loaded.push(r.url().split('/').pop()); });
  await page.goto('./');
  await page.locator('.title a[href="vc-map/"]').click();
  await expect(page.locator('html')).toHaveAttribute('data-reveal-phase', 'open');
  await expect(page.locator('.reveal-canvas')).toHaveCount(1); // the 3D Reveal, not the simple one
  expect(loaded.sort()).toEqual(SOLID.map((t) => t.src.split('/').pop()).sort());
  expect(errors).toEqual([]);
});
