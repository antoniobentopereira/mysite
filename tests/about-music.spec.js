// About's music: grabbing the Djavan vinyl or the Hermeto Token plays its song.
// The Reveal publishes the playing song on <html> as data-reveal-song.
import { test, expect } from '@playwright/test';

const html = (page) => page.locator('html');
const song = (page) => html(page).getAttribute('data-reveal-song');
const asked = () => [...new Set(songs)]; // each song file once (Chrome fetches a song in pieces)

let errors, songs; // console errors, and the song files the page asked for
test.beforeEach(({ page }) => {
  errors = []; songs = [];
  page.on('console', (m) => { if (m.type() === 'error' && !m.location().url.endsWith('/favicon.ico')) errors.push(m.text()); });
  page.on('pageerror', (e) => errors.push(e.message));
  page.on('request', (r) => { if (r.url().endsWith('.mp3')) songs.push(r.url().split('/').pop()); });
});
test.afterEach(() => expect(errors).toEqual([]));

const openAbout = async (page) => {
  await page.goto('./');
  await page.locator('.title .portal[data-dest="about"] a').click();
  await expect(html(page)).toHaveAttribute('data-reveal-phase', 'open');
};

// Tokens float around, so press all over the stage until one starts the wanted
// song, and keep holding it. A grab counts the moment it is pressed (a press is
// what lets the browser play sound), so each spot is checked straight away.
const grab = (page, wanted) => page.evaluate((wanted) => {
  const stage = document.querySelector('.reveal');
  const at = (type, x, y) => stage.dispatchEvent(new MouseEvent(type, { bubbles: true, cancelable: true, clientX: x, clientY: y, button: 0 }));
  for (let y = 10; y < innerHeight; y += 16) {
    for (let x = 10; x < innerWidth; x += 16) {
      at('mousedown', x, y);
      if (document.documentElement.dataset.revealSong === wanted) return { x, y };
      at('mouseup', x, y);
    }
  }
  return null;
}, wanted);
const release = (page, { x, y }) => page.evaluate(([x, y]) => {
  document.querySelector('.reveal').dispatchEvent(new MouseEvent('mouseup', { bubbles: true, clientX: x, clientY: y, button: 0 }));
}, [x, y]);

test('songs download only once their Token is grabbed, and play while it is held', async ({ page }) => {
  await openAbout(page);
  await expect(page.locator('canvas')).toHaveCount(1);
  await page.waitForTimeout(500);
  expect(songs).toEqual([]); // nothing grabbed yet: no song downloaded
  await expect(html(page)).toHaveAttribute('data-reveal-song', '');

  const held = await grab(page, 'djavan');
  expect(held).not.toBeNull();
  await expect.poll(asked).toContain('djavan.mp3');
  await release(page, held);
  expect(await song(page)).toBe(''); // let go: it fades out and pauses
});

test('grabbing the other Token switches songs, and closing stops the music', async ({ page }) => {
  await openAbout(page);
  await expect(page.locator('canvas')).toHaveCount(1);
  const hermeto = await grab(page, 'hermeto');
  expect(hermeto).not.toBeNull();
  await expect.poll(asked).toContain('hermeto.mp3'); // (looking for it may have grabbed the vinyl too)
  await release(page, hermeto);
  expect(await grab(page, 'djavan')).not.toBeNull();
  expect(await song(page)).toBe('djavan'); // switched
  await expect.poll(() => asked().sort()).toEqual(['djavan.mp3', 'hermeto.mp3']);
  await page.getByRole('button', { name: 'Close' }).click();
  await expect(html(page)).toHaveAttribute('data-reveal-phase', 'rest');
  await expect(html(page)).toHaveAttribute('data-reveal-song', '');
});

test.describe('the simple Reveal (reduced motion)', () => {
  test.use({ reducedMotion: 'reduce' });

  test('has no Tokens and no sound', async ({ page }) => {
    await openAbout(page);
    expect(await grab(page, 'djavan')).toBeNull();
    expect(await grab(page, 'hermeto')).toBeNull();
    expect(songs).toEqual([]);
  });
});
