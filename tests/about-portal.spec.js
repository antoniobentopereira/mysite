// The About portal (first A of ANTONIO), checked as a visitor sees the homepage.
import { test, expect } from '@playwright/test';

const LINKEDIN = 'https://www.linkedin.com/in/antonio-bento-pereira/';
const revealState = (page) => page.locator('html'); // where the Reveal publishes its state
const aboutLink = (page) => page.getByRole('link', { name: 'About Antonio' });
const portalA = (page) => page.locator('.title .portal[data-dest="about"] a');
const ribbon = (page) => page.getByRole('button', { name: "Antonio's LinkedIn (opens in a new tab)" });
const spread = (page) => page.locator('.reveal-spread');

// Fail any test that logs a console error
let errors;
test.beforeEach(({ page, context }) => {
  errors = [];
  page.on('console', (m) => {
    // Chrome asks for /favicon.ico by itself even though the page has an inline icon
    if (m.type() === 'error' && !m.location().url.endsWith('/favicon.ico')) errors.push(`${m.text()} (${m.location().url})`);
  });
  page.on('pageerror', (e) => errors.push(e.message));
  // LinkedIn is never really visited: a new tab gets a blank stand-in page
  return context.route((url) => url.hostname.endsWith('linkedin.com'), (r) => r.fulfill({ contentType: 'text/html', body: '<title>LinkedIn</title>' }));
});
test.afterEach(() => expect(errors).toEqual([]));

const openAbout = async (page) => {
  await page.goto('./');
  await portalA(page).click();
  await expect(revealState(page)).toHaveAttribute('data-reveal-phase', 'open');
};

test.describe('without JavaScript', () => {
  test.use({ javaScriptEnabled: false });

  test('A is a link to LinkedIn, opening in a new tab', async ({ page }) => {
    await page.goto('./');
    await expect(portalA(page)).toHaveText('A');
    await expect(portalA(page)).toHaveAttribute('href', LINKEDIN);
    await expect(portalA(page)).toHaveAttribute('target', '_blank');
    await expect(portalA(page)).toHaveAttribute('rel', /noopener/);
  });

  test('a hidden link "About Antonio" also leads to LinkedIn', async ({ page }) => {
    await page.goto('./');
    await expect(aboutLink(page)).toHaveAttribute('href', LINKEDIN);
    await expect(aboutLink(page)).toHaveAttribute('target', '_blank');
    await expect(aboutLink(page)).toHaveAttribute('rel', /noopener/);
  });
});

test.describe('at rest', () => {
  test('focusing the hidden link draws a focus ring on the A', async ({ page }) => {
    await page.goto('./');
    const a = page.locator('.title .portal[data-dest="about"]');
    await expect(a).toHaveCSS('outline-style', 'none');
    await page.keyboard.press('Tab'); // the Norte link
    await page.keyboard.press('Tab');
    await expect(aboutLink(page)).toBeFocused();
    await expect(a).toHaveCSS('outline-style', 'solid');
    await expect(a).toHaveCSS('outline-color', 'rgb(214, 35, 44)'); // --red
  });

  test('its idle charge glows red', async ({ page }) => {
    await page.goto('./');
    await expect(page.locator('.title .portal[data-dest="about"]')).toHaveCSS('--charge', '#d6232c'); // --red
  });
});

test.describe('opening the About Reveal', () => {
  test('clicking A plays the 3D Reveal (intro, then open) and sets #about', async ({ page }) => {
    await page.goto('./');
    await portalA(page).click();
    await expect(page).toHaveURL(/#about$/);
    await expect(revealState(page)).toHaveAttribute('data-reveal-destination', 'about');
    await expect(revealState(page)).toHaveAttribute('data-reveal-phase', 'intro');
    await expect(page.locator('canvas')).toHaveCount(1);
    await expect(revealState(page)).toHaveAttribute('data-reveal-phase', 'open');
    await expect(revealState(page)).toHaveAttribute('data-reveal-fallback', 'false');
    await expect(page.locator('canvas')).toHaveCount(1);
    const dialog = page.getByRole('dialog', { name: 'About Antonio' });
    await expect(dialog.getByText('ABOUT', { exact: true })).toBeVisible();
    await expect(dialog.getByRole('heading', { name: "Hi, I'm Antonio." })).toBeVisible();
    await expect(dialog.getByText('Height')).toBeVisible(); // the stat block
    await expect(ribbon(page)).toBeVisible();
    await expect(page.locator('.reveal-card')).toHaveCount(0); // no separate card
  });

  test('a click during the intro skips to open', async ({ page }) => {
    await page.goto('./');
    await portalA(page).click();
    await expect(revealState(page)).toHaveAttribute('data-reveal-phase', 'intro');
    await page.mouse.click(10, 300);
    await expect(revealState(page)).toHaveAttribute('data-reveal-phase', 'open', { timeout: 50 });
  });

  test('the hidden link opens it from the keyboard', async ({ page }) => {
    await page.goto('./');
    await aboutLink(page).focus();
    await page.keyboard.press('Enter');
    await expect(page).toHaveURL(/#about$/);
    await expect(revealState(page)).toHaveAttribute('data-reveal-phase', 'open');
    await expect(page.getByRole('button', { name: 'Close' })).toBeFocused();
  });

  test('loading #about opens it directly', async ({ page }) => {
    await page.goto('./#about');
    await expect(revealState(page)).toHaveAttribute('data-reveal-phase', 'open');
    await expect(revealState(page)).toHaveAttribute('data-reveal-destination', 'about');
  });

  test('the open book sits centred, with ABOUT above it, all on screen', async ({ page }) => {
    for (const viewport of [{ width: 1280, height: 800 }, { width: 390, height: 844 }]) {
      await page.setViewportSize(viewport);
      await openAbout(page);
      const book = await spread(page).boundingBox();
      const word = await page.locator('.reveal-word').boundingBox();
      const r = await ribbon(page).boundingBox();
      expect(Math.abs(book.x + book.width / 2 - viewport.width / 2)).toBeLessThanOrEqual(8);
      expect(word.y + word.height).toBeLessThanOrEqual(book.y + 2);
      expect(r.y).toBeGreaterThanOrEqual(book.y + book.height - 2); // hangs from its bottom
      for (const b of [book, word, r]) {
        expect(b.x).toBeGreaterThanOrEqual(0);
        expect(b.x + b.width).toBeLessThanOrEqual(viewport.width);
        expect(b.y + b.height).toBeLessThanOrEqual(viewport.height);
      }
      await page.keyboard.press('Escape');
      await expect(revealState(page)).toHaveAttribute('data-reveal-phase', 'rest');
    }
  });

  test('opening About dismisses the hint line for good', async ({ page }) => {
    const hint = page.getByText('Hint: some letters are doors, try the wiggly ones');
    await openAbout(page);
    await page.keyboard.press('Escape');
    await expect(revealState(page)).toHaveAttribute('data-reveal-phase', 'rest');
    await expect(hint).toBeHidden();
    await page.reload();
    await expect(page.locator('.title')).toBeVisible();
    await expect(hint).toBeHidden();
  });
});

test.describe('the 3D book hands off to the HTML spread (ADR 0003)', () => {
  const floats = (page) => spread(page).evaluate((s) => s.getAnimations().some((a) => a.animationName === 'book-float'));

  test('the HTML spread stays hidden while the 3D book flies in and opens, then takes over and floats', async ({ page }) => {
    await page.goto('./');
    await portalA(page).click();
    await expect(revealState(page)).toHaveAttribute('data-reveal-phase', 'intro');
    await expect(page.locator('canvas')).toHaveCount(1);
    await expect(spread(page)).toBeHidden(); // the 3D book is what shows
    await expect(revealState(page)).toHaveAttribute('data-reveal-phase', 'open');
    await expect(spread(page)).toBeVisible();
    expect(await floats(page)).toBe(true);
  });

  test('closing hides the HTML spread at once: the 3D book closes and flies back', async ({ page }) => {
    await openAbout(page);
    await expect(spread(page)).toBeVisible();
    await page.keyboard.press('Escape');
    await expect(revealState(page)).toHaveAttribute('data-reveal-phase', 'closing');
    await expect(spread(page)).toBeHidden();
    await expect(revealState(page)).toHaveAttribute('data-reveal-phase', 'rest');
  });

  test('resizing while open keeps the spread centred under ABOUT and on screen', async ({ page }) => {
    await page.setViewportSize({ width: 1280, height: 800 });
    await openAbout(page);
    for (const viewport of [{ width: 390, height: 844 }, { width: 1000, height: 700 }]) {
      await page.setViewportSize(viewport);
      await expect(spread(page)).toBeVisible();
      await expect.poll(async () => {
        const b = await spread(page).boundingBox();
        return Math.abs(b.x + b.width / 2 - viewport.width / 2) <= 10 && b.y + b.height <= viewport.height;
      }).toBe(true);
    }
    await page.keyboard.press('Escape');
    await expect(revealState(page)).toHaveAttribute('data-reveal-phase', 'rest');
  });
});

test.describe('closing the About Reveal', () => {
  const ways = {
    '✕': (page) => page.getByRole('button', { name: 'Close' }).click(),
    'Esc': (page) => page.keyboard.press('Escape'),
    'Back': (page) => page.goBack(),
  };
  for (const [way, doClose] of Object.entries(ways)) {
    test(`${way} closes it, clears the hash and returns focus to the About link`, async ({ page }) => {
      await openAbout(page);
      await doClose(page);
      await expect(revealState(page)).toHaveAttribute('data-reveal-phase', 'rest');
      await expect(page).toHaveURL(/\/$/);
      await expect(page.getByRole('dialog')).toHaveCount(0);
      await expect(page.locator('canvas')).toHaveCount(0);
      await expect(aboutLink(page)).toBeFocused();
    });
  }
});

test.describe('the ribbon (Enter control)', () => {
  const pressRibbon = {
    tap: (page) => ribbon(page).click(),
    Enter: async (page) => { await ribbon(page).focus(); await page.keyboard.press('Enter'); },
    Space: async (page) => { await ribbon(page).focus(); await page.keyboard.press('Space'); },
  };
  for (const [way, press] of Object.entries(pressRibbon)) {
    test(`${way} opens LinkedIn in a new tab, and the Reveal stays open`, async ({ page, context }) => {
      await openAbout(page);
      const newTab = context.waitForEvent('page');
      await press(page);
      await expect(await newTab).toHaveURL(LINKEDIN);
      await page.waitForTimeout(500);
      await expect(page).toHaveURL(/#about$/);
      await expect(revealState(page)).toHaveAttribute('data-reveal-phase', 'open');
    });
  }

  // Press the middle of the ribbon, pull it down by dy pixels, let go
  const pull = async (page, dy) => {
    const r = await ribbon(page).boundingBox();
    await page.mouse.move(r.x + r.width / 2, r.y + r.height / 2);
    await page.mouse.down();
    await page.mouse.move(r.x + r.width / 2, r.y + r.height / 2 + dy, { steps: 8 });
    await page.mouse.up();
  };
  const flutters = (page) => spread(page).evaluate((s) => s.getAnimations().some((a) => a.animationName === 'book-flutter'));

  test('pulling it down far enough opens LinkedIn; the book flutters and the ribbon springs back', async ({ page, context }) => {
    await openAbout(page);
    const before = await ribbon(page).boundingBox();
    const newTab = context.waitForEvent('page');
    await pull(page, 90);
    await expect(await newTab).toHaveURL(LINKEDIN);
    expect(await flutters(page)).toBe(true);
    await expect(revealState(page)).toHaveAttribute('data-reveal-phase', 'open');
    await expect.poll(async () => (await page.locator('.ribbon-tail').boundingBox()).height).toBeCloseTo(before.height, 0);
  });

  test('a short pull springs back without firing', async ({ page, context }) => {
    let opened = false;
    context.on('page', () => { opened = true; });
    await openAbout(page);
    await pull(page, 20);
    await page.waitForTimeout(500);
    expect(opened).toBe(false);
    expect(await flutters(page)).toBe(false);
  });

  test('a hint says to pull it', async ({ page }) => {
    for (const viewport of [{ width: 1280, height: 800 }, { width: 390, height: 844 }]) {
      await page.setViewportSize(viewport);
      await openAbout(page);
      const hint = page.getByText('pull the ribbon ↓');
      await expect(hint).toBeVisible();
      const h = await hint.boundingBox();
      expect(h.x).toBeGreaterThanOrEqual(0);
      expect(h.x + h.width).toBeLessThanOrEqual(viewport.width);
      expect(h.y + h.height).toBeLessThanOrEqual(viewport.height);
      await page.keyboard.press('Escape');
      await expect(revealState(page)).toHaveAttribute('data-reveal-phase', 'rest');
    }
  });

  test('a tap on the ribbon during the intro only skips the intro', async ({ page, context }) => {
    let opened = false;
    context.on('page', () => { opened = true; });
    await page.goto('./');
    await portalA(page).click();
    await expect(revealState(page)).toHaveAttribute('data-reveal-phase', 'intro');
    // Where the ribbon will be: it is still hidden (the 3D book hasn't handed off yet)
    await page.locator('.ribbon').click({ force: true });
    await expect(revealState(page)).toHaveAttribute('data-reveal-phase', 'open');
    await page.waitForTimeout(500);
    expect(opened).toBe(false);
  });
});

test.describe('spreads and page turning', () => {
  const spreadIs = (page, name) => expect(revealState(page)).toHaveAttribute('data-reveal-spread', name);
  const dialog = (page) => page.getByRole('dialog', { name: 'About Antonio' });
  const next = (page) => dialog(page).getByRole('button', { name: 'Next page' });
  const prev = (page) => dialog(page).getByRole('button', { name: 'Previous page' });
  const dot = (page, name) => dialog(page).getByRole('button', { name, exact: true });

  test('the Spotify playlist in the third cool fact is a link, opening in a new tab', async ({ page }) => {
    await openAbout(page);
    await dot(page, 'Cool facts').click();
    const link = dialog(page).locator('.facts li').nth(2).getByRole('link', { name: 'Spotify' });
    await expect(link).toHaveAttribute('href', 'https://open.spotify.com/playlist/4fR910m1L2gzxhmt4of5h8');
    await expect(link).toHaveAttribute('target', '_blank');
    await expect(link).toHaveAttribute('rel', /noopener/);
    await expect(link).toHaveCSS('color', 'rgb(15, 111, 158)'); // the site's blue
    await expect(link).toHaveCSS('text-decoration-line', 'underline');
  });

  test('starts on Hi; › and ‹ move through Photos and Cool facts, without wrapping', async ({ page }) => {
    await openAbout(page);
    await spreadIs(page, 'hi');
    await expect(dialog(page).getByText('Lives in')).toBeVisible();
    await next(page).click();
    await spreadIs(page, 'photos');
    await expect(dialog(page).locator('.photo-spot:visible')).toHaveCount(4);
    await next(page).click();
    await spreadIs(page, 'facts');
    await expect(dialog(page).getByRole('heading', { name: 'Cool facts' })).toBeVisible();
    await expect(dialog(page).locator('.facts li:visible')).toHaveCount(5);
    await expect(next(page)).toHaveAttribute('aria-disabled', 'true'); // the last spread: no wrapping
    await page.keyboard.press('ArrowRight');
    await spreadIs(page, 'facts');
    await prev(page).click();
    await spreadIs(page, 'photos');
    await prev(page).click();
    await spreadIs(page, 'hi');
    await expect(prev(page)).toHaveAttribute('aria-disabled', 'true');
    await page.keyboard.press('ArrowLeft');
    await spreadIs(page, 'hi');
    await expect(dialog(page).getByRole('heading', { name: "Hi, I'm Antonio." })).toBeVisible();
  });

  test('turning plays a page flip, which then goes away', async ({ page }) => {
    await openAbout(page);
    await next(page).click();
    await expect(page.locator('.leaf')).toHaveCount(1);
    await expect(page.locator('.leaf')).toHaveCount(0);
  });

  test('→ and ← turn pages', async ({ page }) => {
    await openAbout(page);
    await page.keyboard.press('ArrowRight');
    await spreadIs(page, 'photos');
    await page.keyboard.press('ArrowRight');
    await spreadIs(page, 'facts');
    await page.keyboard.press('ArrowLeft');
    await spreadIs(page, 'photos');
  });

  test('the dots jump to a spread and mark the current one', async ({ page }) => {
    await openAbout(page);
    await expect(dot(page, 'Hi')).toHaveAttribute('aria-current', 'true');
    await dot(page, 'Cool facts').click();
    await spreadIs(page, 'facts');
    await expect(dot(page, 'Cool facts')).toHaveAttribute('aria-current', 'true');
    await expect(dot(page, 'Hi')).not.toHaveAttribute('aria-current', 'true');
    await dot(page, 'Photos').click();
    await spreadIs(page, 'photos');
  });

  test('the spread resets to Hi when the Reveal opens again', async ({ page }) => {
    await openAbout(page);
    await page.keyboard.press('ArrowRight');
    await spreadIs(page, 'photos');
    await page.keyboard.press('Escape');
    await expect(revealState(page)).toHaveAttribute('data-reveal-phase', 'rest');
    await expect(revealState(page)).toHaveAttribute('data-reveal-spread', '');
    await portalA(page).click();
    await spreadIs(page, 'hi');
  });

  test('Photos: four taped, tilted photos with alt text, two per page', async ({ page }) => {
    for (const viewport of [{ width: 1280, height: 800 }, { width: 390, height: 844 }]) {
      await page.setViewportSize(viewport);
      await openAbout(page);
      await page.keyboard.press('ArrowRight');
      await spreadIs(page, 'photos');
      const photos = dialog(page).locator('.spread[data-spread="photos"] img');
      await expect(photos).toHaveCount(4);
      for (const img of await photos.all()) {
        await expect(img).toBeVisible();
        expect((await img.getAttribute('alt')).length).toBeGreaterThan(15);
        expect(await img.evaluate((i) => i.complete && i.naturalWidth > 0)).toBe(true); // loaded
        expect(await img.getAttribute('src')).toMatch(/\.webp$/);
      }
      for (const pageSide of ['left', 'right']) {
        await expect(dialog(page).locator(`.spread[data-spread="photos"] .page-${pageSide} .photo-spot`)).toHaveCount(2);
      }
      const spots = dialog(page).locator('.spread[data-spread="photos"] .photo-spot');
      const tilts = [];
      for (const spot of await spots.all()) {
        await expect(spot.locator('.tape')).toHaveCount(4); // one strip per corner
        tilts.push(await spot.evaluate((s) => getComputedStyle(s).rotate));
      }
      await expect(dialog(page).getByText('Hunting my lunch.')).toBeVisible(); // a caption
      for (const t of tilts) expect(Math.abs(parseFloat(t))).toBeGreaterThan(0); // slightly tilted...
      for (const t of tilts) expect(Math.abs(parseFloat(t))).toBeLessThanOrEqual(6); // ...not wonky
      expect(new Set(tilts).size).toBeGreaterThan(1); // not all the same way
      await page.keyboard.press('Escape');
      await expect(revealState(page)).toHaveAttribute('data-reveal-phase', 'rest');
    }
  });

  test('a photo caption shows when there is one, nothing when blank', async ({ page }) => {
    await page.goto('./');
    const captions = await page.evaluate(async () => {
      const { buildBook } = await import('./portals/book.js');
      const { DESTINATIONS } = await import('./portals/destinations.js');
      const content = structuredClone(DESTINATIONS.about.spread);
      content.photos.forEach((p, i) => { p.caption = i === 1 ? 'On the boat' : ''; });
      return [...buildBook(content).el.querySelectorAll('.photo-spot')].map((s) => s.querySelector('figcaption')?.textContent ?? null);
    });
    expect(captions).toEqual([null, 'On the boat', null, null]);
  });

  test('the controls stay on screen and clear of the ribbon', async ({ page }) => {
    for (const viewport of [{ width: 1280, height: 800 }, { width: 390, height: 844 }]) {
      await page.setViewportSize(viewport);
      await openAbout(page);
      const r = await ribbon(page).boundingBox();
      for (const b of [await prev(page).boundingBox(), await next(page).boundingBox()]) {
        expect(b.y + b.height).toBeLessThanOrEqual(viewport.height);
        expect(b.x + b.width <= r.x || b.x >= r.x + r.width).toBe(true);
      }
      await page.keyboard.press('Escape');
      await expect(revealState(page)).toHaveAttribute('data-reveal-phase', 'rest');
    }
  });
});

test.describe('reduced motion', () => {
  test.use({ reducedMotion: 'reduce' });

  test('pages turn at once, and the age is worked out from the birth date', async ({ page }) => {
    await page.clock.setFixedTime(new Date('2026-01-19T12:00:00'));
    await openAbout(page);
    const age = page.locator('.stats div', { hasText: 'Age' }).locator('dd');
    await expect(age).toHaveText('25');
    await page.getByRole('button', { name: 'Next page' }).click();
    await expect(revealState(page)).toHaveAttribute('data-reveal-spread', 'photos');
    await expect(page.locator('.leaf')).toHaveCount(0); // no flip animation
    await page.clock.setFixedTime(new Date('2026-01-20T12:00:00'));
    await page.keyboard.press('Escape');
    await expect(revealState(page)).toHaveAttribute('data-reveal-phase', 'rest');
    await portalA(page).click();
    await expect(age).toHaveText('26');
  });

  test('uses the simple Reveal: lilac, ABOUT, the spread and a working ribbon, no 3D canvas', async ({ page, context }) => {
    await openAbout(page);
    await expect(revealState(page)).toHaveAttribute('data-reveal-fallback', 'true');
    await expect(page.locator('canvas')).toHaveCount(0);
    await expect(page.locator('.reveal')).toHaveCSS('background-color', 'rgb(183, 154, 230)'); // --lilac
    await expect(page.getByText('ABOUT', { exact: true })).toBeVisible();
    await expect(page.getByRole('heading', { name: "Hi, I'm Antonio." })).toBeVisible();
    const newTab = context.waitForEvent('page');
    await ribbon(page).click();
    await expect(await newTab).toHaveURL(LINKEDIN);
    await expect(revealState(page)).toHaveAttribute('data-reveal-phase', 'open');
    expect(await page.locator('.reveal-spread').evaluate((s) => s.getAnimations().length)).toBe(0); // no flutter
  });
});

test('the first About Reveal downloads under ~520 KB compressed, songs not counted', async ({ page, baseURL }) => {
  const { gzipSync } = await import('node:zlib');
  const bodies = []; // everything from our site but songs: the homepage, then the Reveal with its photos
  page.on('response', (r) => {
    if (r.url().startsWith(baseURL) && !r.url().endsWith('.mp3')) bodies.push(r.body().catch(() => Buffer.alloc(0)));
  });
  await page.goto('./');
  await portalA(page).click();
  await expect(revealState(page)).toHaveAttribute('data-reveal-phase', 'open');
  await expect(page.locator('canvas')).toHaveCount(1);
  // The photos load when the Reveal opens, before their spread is turned to
  await expect.poll(() => page.locator('.reveal-spread img').evaluateAll((imgs) => imgs.length === 4 && imgs.every((i) => i.complete && i.naturalWidth > 0))).toBe(true);
  // Our test server doesn't compress; Cloudflare does (gzip or better)
  const total = (await Promise.all(bodies)).reduce((sum, b) => sum + gzipSync(b).length, 0);
  console.log(`first About Reveal: ${(total / 1024).toFixed(0)} KB compressed`);
  expect(total).toBeLessThanOrEqual(520 * 1024);
});

test('Ctrl-click on A is left to the browser (a new tab), and the homepage stays at rest', async ({ page }) => {
  await page.goto('./');
  // Note whether the page took over the click, then stop the browser from really opening LinkedIn
  await page.evaluate(() => document.addEventListener('click', (e) => { window.takenOver = e.defaultPrevented; e.preventDefault(); }));
  await portalA(page).click({ modifiers: ['ControlOrMeta'] });
  expect(await page.evaluate(() => window.takenOver)).toBe(false);
  await page.waitForTimeout(300);
  await expect(revealState(page)).toHaveAttribute('data-reveal-phase', 'rest');
});
