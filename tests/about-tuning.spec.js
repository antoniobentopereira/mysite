// The tuning panel's About section (Antonio only, local): colours and layouts,
// changed live on the open About Reveal and kept in this browser.
import { test, expect } from '@playwright/test';

const revealState = (page) => page.locator('html');
const panel = (page) => page.getByRole('group', { name: 'Tuning' });
const about = (page) => panel(page).getByRole('group', { name: 'About' });
const stage = (page) => page.locator('.reveal');
const spread = (page) => page.locator('.reveal-spread');
const cssVar = (loc, name) => loc.evaluate((el, n) => getComputedStyle(el).getPropertyValue(n).trim(), name);

let errors;
test.beforeEach(({ page, context }) => {
  errors = [];
  page.on('console', (m) => {
    if (m.type() === 'error' && !m.location().url.endsWith('/favicon.ico')) errors.push(`${m.text()} (${m.location().url})`);
  });
  page.on('pageerror', (e) => errors.push(e.message));
  return context.route((url) => url.hostname.endsWith('linkedin.com'), (r) => r.fulfill({ contentType: 'text/html', body: '<title>LinkedIn</title>' }));
});
test.afterEach(() => expect(errors).toEqual([]));

const openAbout = async (page) => {
  await page.goto('./');
  await page.locator('.title .portal[data-dest="about"] a').click();
  await expect(revealState(page)).toHaveAttribute('data-reveal-phase', 'open');
  await panel(page).getByText('Tuning', { exact: true }).click(); // unfold it (it would cover the A)
};

test.describe('in the simple Reveal', () => {
  test.use({ reducedMotion: 'reduce' });

  test('a colour preset recolours the open About at once, and the pickers follow it', async ({ page }) => {
    await openAbout(page);
    await expect.poll(() => cssVar(stage(page), '--reveal-bg')).toBe('#b79ae6'); // the default: lilac
    await about(page).getByRole('button', { name: 'yellow + blue' }).click();
    await expect.poll(() => cssVar(stage(page), '--reveal-bg')).toBe('#f2b705');
    await expect.poll(() => cssVar(stage(page), '--reveal-accent')).toBe('#0f6f9e');
    await expect(page.locator('.reveal-word')).toHaveCSS('color', 'rgb(15, 111, 158)');
    await expect(about(page).getByLabel('Background')).toHaveValue('#f2b705');
    await expect(about(page).getByLabel('Book')).toHaveValue('#0f6f9e');
  });

  test('the three pickers recolour background, book and shade', async ({ page }) => {
    await openAbout(page);
    await about(page).getByLabel('Background').fill('#14803c');
    await about(page).getByLabel('Book').fill('#f08a1c');
    await about(page).getByLabel('Shade').fill('#3b3b14');
    await expect.poll(() => cssVar(stage(page), '--reveal-bg')).toBe('#14803c');
    await expect.poll(() => cssVar(stage(page), '--reveal-accent')).toBe('#f08a1c');
    await expect.poll(() => cssVar(stage(page), '--reveal-shade')).toBe('#3b3b14');
  });

  test('layouts, photo tilt and paper change the open book live', async ({ page }) => {
    await openAbout(page);
    const hi = page.locator('.spread[data-spread="hi"]');
    await expect(hi.locator('.page-left .stats')).toHaveCount(1);
    await about(page).getByLabel('Hi spread').selectOption('stats-right');
    await expect(hi.locator('.page-right .stats')).toHaveCount(1);
    await expect(hi.locator('.page-left h2')).toHaveText("Hi, I'm Antonio.");

    await about(page).getByLabel('Photos spread').selectOption('overlap');
    await expect(spread(page)).toHaveAttribute('data-photos', 'overlap');
    await about(page).getByLabel('Facts spread').selectOption('notes');
    await expect(spread(page)).toHaveAttribute('data-facts', 'notes');
    await about(page).getByLabel('Paper').selectOption('lined');
    await expect(spread(page)).toHaveAttribute('data-paper', 'lined');
    await about(page).getByRole('slider', { name: 'Photo tilt' }).fill('0');
    await expect.poll(() => cssVar(spread(page), '--photo-tilt')).toBe('0');
    // No tilt: the prints sit straight
    await expect(page.locator('.spread[data-spread="photos"] .photo-spot').first()).toHaveCSS('rotate', '0deg');
  });

  test('the choices are kept after a reload, and Reset forgets them', async ({ page }) => {
    await openAbout(page);
    await about(page).getByRole('button', { name: 'green + orange' }).click();
    await about(page).getByLabel('Paper').selectOption('dotted');
    await about(page).getByLabel('Hi spread').selectOption('stats-right');
    await page.goto('./'); // closes the Reveal; opening About again shows the saved look
    await page.locator('.title .portal[data-dest="about"] a').click();
    await expect(revealState(page)).toHaveAttribute('data-reveal-phase', 'open');
    await expect.poll(() => cssVar(stage(page), '--reveal-bg')).toBe('#14803c');
    await expect(spread(page)).toHaveAttribute('data-paper', 'dotted');
    await expect(page.locator('.spread[data-spread="hi"] .page-right .stats')).toHaveCount(1);
    await panel(page).getByText('Tuning', { exact: true }).click();
    await expect(about(page).getByLabel('Paper')).toHaveValue('dotted');
    await panel(page).getByRole('button', { name: 'Reset' }).click();
    await page.waitForLoadState(); // still on #about: it opens again, with the defaults
    await expect(revealState(page)).toHaveAttribute('data-reveal-phase', 'open');
    await expect.poll(() => cssVar(stage(page), '--reveal-bg')).toBe('#b79ae6');
    await expect(spread(page)).toHaveAttribute('data-paper', 'plain');
  });
});

test('in the 3D Reveal, colours change live, and Replay replays About', async ({ page }) => {
  await openAbout(page);
  await expect(page.locator('canvas')).toHaveCount(1);
  await about(page).getByRole('button', { name: 'purple + lilac' }).click();
  await expect.poll(() => cssVar(stage(page), '--reveal-bg')).toBe('#8e2a9c');
  await about(page).getByLabel('Facts spread').selectOption('notes');
  await panel(page).getByRole('button', { name: 'Replay' }).click();
  await expect(revealState(page)).toHaveAttribute('data-reveal-phase', 'intro');
  await expect(revealState(page)).toHaveAttribute('data-reveal-destination', 'about');
  await expect(revealState(page)).toHaveAttribute('data-reveal-phase', 'open');
  await expect.poll(() => cssVar(stage(page), '--reveal-bg')).toBe('#8e2a9c');
  await expect(spread(page)).toHaveAttribute('data-facts', 'notes');
  await expect(page.locator('canvas')).toHaveCount(1);
});
