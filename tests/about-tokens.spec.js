// The About Tokens: sticker art, one SVG file each (the Norte sticker recipe).
import { test, expect } from '@playwright/test';
import { readFile } from 'node:fs/promises';
import { DESTINATIONS } from '../public/portals/destinations.js';

const TOKENS = DESTINATIONS.about.tokens;
const file = (name) => new URL(`../public/portals/tokens/about/${name}`, import.meta.url);
const fileName = (src) => src.split('/').pop();
const read = (name) => readFile(file(name), 'utf8');

test('About has its eleven Tokens in letter order (N T O N I O B E N T O), five of them flat stickers', () => {
  expect(TOKENS.map((t) => [t.name, t.kind])).toEqual([
    ['basketball', 'model'], ['tennis ball', 'model'], ['speargun + fish', 'sticker'],
    ['beer', 'model'], ['Djavan vinyl', 'model'], ['Flamengo crest', 'sticker'],
    ['laptop', 'sticker'], ['portal swirl', 'sticker'], ['Hermeto bobblehead', 'model'],
    ['hang glider', 'sticker'], ['bento box', 'model'],
  ]);
});

test('each Token has its own art: no two share a file', () => {
  const files = TOKENS.map((t) => fileName(t.src));
  expect(new Set(files).size).toBe(files.length);
});

// Every flat sticker Token
for (const { name, src } of TOKENS.filter((t) => t.src.endsWith('.svg'))) {
  test(`the ${name} sticker is light and in the shared sticker frame`, async () => {
    const svg = await read(fileName(src));
    expect(Buffer.byteLength(svg)).toBeLessThan(30 * 1024);
    expect(svg).toMatch(/<svg[^>]*viewBox="0 0 100 100"/);
    expect(svg).toMatch(/class="sticker-edge"/); // the white die-cut border every sticker has
  });
}

// The 3D Tokens built in code: each its own module, following the
// createToken contract (see tokens/norte/compass.js)
const SOLID = TOKENS.filter((t) => t.kind === 'model' && t.src.endsWith('.js'));

test('all six 3D Tokens are built in code: basketball, tennis ball, beer, bento box, Djavan vinyl, Hermeto bobblehead', () => {
  expect(SOLID.map((t) => t.name).sort()).toEqual(['Djavan vinyl', 'Hermeto bobblehead', 'basketball', 'beer', 'bento box', 'tennis ball']);
});

test('every sticker is final art: no stand-ins left', async () => {
  const { readdir } = await import('node:fs/promises');
  for (const f of (await readdir(file('./'))).filter((f) => f.endsWith('.svg'))) {
    expect(await read(f), f).not.toMatch(/stand-in/i);
  }
});

test('while his song plays Hermeto’s head wobbles on its spring, and it settles after', async () => {
  const THREE = await import('three');
  const { createToken } = await import(file('hermeto-bobblehead.js').href);
  const token = createToken(THREE);
  const head = token.object.getObjectByName('head');
  const tilt = () => Math.hypot(head.rotation.x, head.rotation.z);
  const play = (ms, playing) => { let most = 0; for (let t = 0; t < ms; t += 16) { token.update(16, { target: null, turn: 0, playing }); most = Math.max(most, tilt()); } return most; };
  expect(play(1000, false)).toBe(0); // silent: he stands still
  expect(play(2000, true)).toBeGreaterThan(0.08); // dancing
  play(4000, false);
  expect(tilt()).toBeLessThan(0.005); // settled
  token.dispose();
});

test('the Djavan covers are small WebP textures and the big originals are gone', async () => {
  const { stat } = await import('node:fs/promises');
  for (const side of ['front', 'back']) {
    const { size } = await stat(file(`djavan-${side}.webp`));
    expect(size).toBeLessThan(60 * 1024);
    expect(size).toBeGreaterThan(15 * 1024); // still sharp enough to read
  }
  await expect(stat(file('djavan-front.jpeg'))).rejects.toThrow();
});

test('the Djavan vinyl\'s disc peeks out of the sleeve\'s side and slides out on demand', async () => {
  const THREE = await import('three');
  const { createToken } = await import(file('djavan-vinyl.js').href);
  const token = createToken(THREE);
  const right = () => new THREE.Box3().setFromObject(token.object, true).max.x;
  const resting = right();
  token.slideDisc(1); // halfway out of the sleeve (ticket 09 plays it like this)
  expect(right()).toBeGreaterThan(resting + 0.2);
  token.slideDisc(0);
  expect(right()).toBeCloseTo(resting, 5);
  token.dispose();
});

test('while its song plays the vinyl slides its disc out and spins it, then slides it back', async () => {
  const THREE = await import('three');
  const { createToken } = await import(file('djavan-vinyl.js').href);
  const token = createToken(THREE);
  const right = () => new THREE.Box3().setFromObject(token.object, true).max.x;
  const resting = right();
  const spinOf = () => { // the disc's turn, read from its label mark's direction
    const mark = token.object.getObjectByName('label-mark');
    const p = mark.getWorldPosition(new THREE.Vector3()), c = mark.parent.getWorldPosition(new THREE.Vector3());
    return Math.atan2(p.y - c.y, p.x - c.x);
  };
  const play = (ms, playing) => { for (let t = 0; t < ms; t += 16) token.update(16, { target: null, turn: 0, playing }); };
  play(100, true);
  const spin = spinOf();
  play(1500, true);
  expect(right()).toBeGreaterThan(resting + 0.2); // halfway out
  expect(spinOf()).not.toBeCloseTo(spin, 2); // turning
  play(2000, false);
  expect(right()).toBeCloseTo(resting, 2); // back in its sleeve
  token.dispose();
});

for (const { name, src } of SOLID) {
  test(`the ${name} 3D Token fits its 1-unit box and cleans up after itself`, async () => {
    const THREE = await import('three');
    const { createToken } = await import(file(fileName(src)).href);
    const token = createToken(THREE);
    // Measured from the real points (precise), so a tipped ball isn't boxed as bigger than it is
    const box = new THREE.Box3().setFromObject(token.object, true);
    for (const axis of ['x', 'y', 'z']) {
      expect(Math.max(-box.min[axis], box.max[axis])).toBeLessThanOrEqual(0.55);
    }
    token.update?.(16, { target: null, turn: 0, playing: false });
    token.update?.(16, { target: null, turn: 0, playing: true }); // a Token with a song hears it is playing
    expect(() => token.dispose()).not.toThrow();
  });
}

test('opening the About Reveal loads the 3D Tokens\' own code', async ({ page }) => {
  const errors = [];
  page.on('pageerror', (e) => errors.push(e.message));
  page.on('console', (m) => { if (m.type() === 'error' && !m.location().url.endsWith('/favicon.ico')) errors.push(m.text()); });
  const loaded = [];
  const covers = [];
  page.on('response', (r) => {
    if (/tokens\/about\/[\w-]+\.js$/.test(r.url()) && r.ok()) loaded.push(fileName(r.url()));
    if (/tokens\/about\/djavan-\w+\.webp$/.test(r.url()) && r.ok()) covers.push(fileName(r.url()));
  });
  await page.goto('./');
  await page.locator('.title .portal[data-dest="about"] a').click();
  await expect(page.locator('html')).toHaveAttribute('data-reveal-phase', 'open');
  await expect(page.locator('canvas')).toHaveCount(1);
  expect(loaded.sort()).toEqual(SOLID.map((t) => fileName(t.src)).sort());
  // The vinyl's sleeve shows both real covers
  await expect.poll(() => covers.sort()).toEqual(['djavan-back.webp', 'djavan-front.webp']);
  expect(errors).toEqual([]);
});

test('the Flamengo sticker uses the official crest, undistorted', async () => {
  const crest = await read('flamengo.svg');
  const sticker = await read(fileName(TOKENS.find((t) => t.name === 'Flamengo crest').src));
  // Every shape of the official crest is there, unchanged
  const shapes = [...crest.matchAll(/\sd="([^"]+)"/g)].map((m) => m[1]);
  expect(shapes).toHaveLength(3);
  for (const d of shapes) expect(sticker).toContain(d);
  // and it is resized by one number, the same both ways (never squashed)
  const scales = [...sticker.matchAll(/scale\(([^)]*)\)/g)].map((m) => m[1].trim());
  expect(scales.length).toBeGreaterThan(0);
  for (const s of scales) expect(s).toMatch(/^[\d.]+$/);
  expect(sticker).not.toMatch(/matrix\(/);
});
