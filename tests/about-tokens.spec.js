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

// Every About Token is a sticker for now: the 3D ones show a stand-in sticker of
// the same object until their code is written.
for (const { name, kind, src } of TOKENS.filter((t) => t.src.endsWith('.svg'))) {
  test(`the ${name} sticker is light and in the shared sticker frame`, async () => {
    const svg = await read(fileName(src));
    expect(Buffer.byteLength(svg)).toBeLessThan(30 * 1024);
    expect(svg).toMatch(/<svg[^>]*viewBox="0 0 100 100"/);
    expect(svg).toMatch(/class="sticker-edge"/); // the white die-cut border every sticker has
    // The flat Tokens are final art; only a 3D Token may still show a stand-in
    if (kind === 'sticker') expect(svg).not.toMatch(/stand-in/i);
  });
}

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
