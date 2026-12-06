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

  test('a tap on the ribbon during the intro only skips the intro', async ({ page, context }) => {
    let opened = false;
    context.on('page', () => { opened = true; });
    await page.goto('./');
    await portalA(page).click();
    await expect(revealState(page)).toHaveAttribute('data-reveal-phase', 'intro');
    await ribbon(page).click({ force: true }); // still fading in
    await expect(revealState(page)).toHaveAttribute('data-reveal-phase', 'open');
    await page.waitForTimeout(500);
    expect(opened).toBe(false);
  });
});

test.describe('reduced motion', () => {
  test.use({ reducedMotion: 'reduce' });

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
  });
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
