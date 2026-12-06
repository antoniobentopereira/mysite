// The Case portal (the T, into Bash), checked as a visitor sees the homepage.
// Kept small on purpose: only what catches a broken portal (see the T-portal spec).
import { test, expect } from '@playwright/test';

const revealState = (page) => page.locator('html'); // where the Reveal publishes its state
const caseLink = (page) => page.getByRole('link', { name: 'The Case: Bash' });
const portalT = (page) => page.locator('.title .portal[data-dest="case"] a');
// The Enter control: the Case step of the progress bar, a link into Bash
const enterBash = (page) => page.getByRole('link', { name: 'Case: enter Bash' });

// Fail any test that logs a console error
let errors;
test.beforeEach(({ page }) => {
  errors = [];
  page.on('console', (m) => {
    if (m.type() === 'error' && !m.location().url.endsWith('/favicon.ico')) errors.push(`${m.text()} (${m.location().url})`);
  });
  page.on('pageerror', (e) => errors.push(e.message));
});
test.afterEach(() => expect(errors).toEqual([]));

test.describe('without JavaScript', () => {
  test.use({ javaScriptEnabled: false });

  test('T is a plain link to Bash, and a hidden "The Case: Bash" link leads there too', async ({ page }) => {
    await page.goto('./');
    await expect(caseLink(page)).toHaveAttribute('href', 'bash/');
    await expect(portalT(page)).toHaveText('T');
    await portalT(page).click();
    await expect(page).toHaveURL(/\/bash\/$/);
  });
});

test('focusing the hidden link rings the T; its idle charge is the site yellow', async ({ page }) => {
  await page.goto('./');
  const t = page.locator('.title .portal[data-dest="case"]');
  await expect(t).toHaveCSS('--charge', '#f2b705');
  await page.keyboard.press('Tab');
  while (!(await caseLink(page).evaluate((a) => a === document.activeElement))) await page.keyboard.press('Tab');
  await expect(t).toHaveCSS('outline-style', 'solid');
});

test('clicking T opens The Case (#case), and Esc closes it', async ({ page }) => {
  await page.goto('./');
  await portalT(page).click();
  await expect(page).toHaveURL(/#case$/);
  await expect(revealState(page)).toHaveAttribute('data-reveal-destination', 'case');
  await expect(revealState(page)).toHaveAttribute('data-reveal-phase', 'open', { timeout: 10_000 });
  await expect(revealState(page)).toHaveAttribute('data-reveal-fallback', 'false');
  const dialog = page.getByRole('dialog', { name: 'The Case: Bash' });
  await expect(dialog.getByRole('heading', { name: 'Bash, 2035.' })).toBeVisible();
  // The 3D heading is also real text (visually hidden), for screen readers
  await expect(dialog.getByRole('heading', { name: 'The case.' })).toHaveCount(1);
  await page.keyboard.press('Escape');
  await expect(revealState(page)).toHaveAttribute('data-reveal-phase', 'rest');
  await expect(page).not.toHaveURL(/#case/);
  await expect(page.locator('.hint')).toBeHidden(); // opening a portal dismissed the hint
});

test('a shared #case link opens it directly; ✕ closes it', async ({ page }) => {
  await page.goto('./#case');
  await expect(revealState(page)).toHaveAttribute('data-reveal-phase', 'open');
  await page.getByRole('button', { name: 'Close' }).click();
  await expect(revealState(page)).toHaveAttribute('data-reveal-phase', 'rest');
});

// Every way to tick the Case step: Enter, Space, a tap, a drag from Questions into Case
const ways = {
  Enter: (page) => enterBash(page).press('Enter'),
  Space: (page) => enterBash(page).press(' '),
  tap: (page) => enterBash(page).click(),
  drag: async (page) => {
    const box = await enterBash(page).boundingBox(); // starts at the line end, ends past the Case box
    const y = box.y + box.height * 0.3;
    await page.mouse.move(box.x + 2, y);
    await page.mouse.down();
    await page.mouse.move(box.x + box.width, y, { steps: 8 });
    await page.mouse.up();
  },
};
for (const [way, tick] of Object.entries(ways)) {
  test(`ticking the Case step (${way}) shows "Opening Bash…", then goes to Bash`, async ({ page }) => {
    await page.goto('./#case');
    await expect(revealState(page)).toHaveAttribute('data-reveal-phase', 'open', { timeout: 10_000 });
    await tick(page);
    await expect(page.getByText('Opening Bash…')).toBeVisible();
    await expect(page).toHaveURL(/\/bash\/$/);
  });
}

test.describe('reduced motion', () => {
  test.use({ reducedMotion: 'reduce' });

  test('uses the simple version ("The case." as text), and the Enter control still goes to Bash', async ({ page }) => {
    await page.goto('./');
    await portalT(page).click();
    await expect(revealState(page)).toHaveAttribute('data-reveal-phase', 'open');
    await expect(revealState(page)).toHaveAttribute('data-reveal-fallback', 'true');
    await expect(page.getByRole('heading', { name: 'The case.' })).toBeVisible();
    await expect(enterBash(page)).toHaveAttribute('href', 'bash/'); // a plain link
    await enterBash(page).click();
    await expect(page).toHaveURL(/\/bash\/$/);
  });
});
