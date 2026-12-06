// The About Hero: the 3D book's contract (heroes/about-book.js), checked in Node.
import { test, expect } from '@playwright/test';

const THREE = await import('three');
const book = await import(new URL('../public/portals/heroes/about-book.js', import.meta.url).href);

// The open book's shape on screen (px): a wide two-page spread and a phone notepad
const SLOTS = {
  'wide (opens sideways)': { width: 820, height: 420, upward: false },
  'phone (opens upward)': { width: 360, height: 520, upward: true },
};
const boxOf = (hero) => {
  hero.object.updateMatrixWorld(true);
  const b = new THREE.Box3();
  // The page block and covers only: the flat shadow sticks out on purpose
  hero.object.traverse((o) => { if (o.isMesh && o.name !== 'shadow') b.expandByObject(o); });
  return b;
};

for (const [name, slot] of Object.entries(SLOTS)) {
  test(`${name}: open, the book exactly fills its slot; closed, it is the size letterBounds says`, () => {
    const hero = book.createHero(THREE, { color: '#d6232c' });
    const size = hero.fit(slot);
    expect(size).toBe(slot.width); // the scene scales the BOX to this many px
    const k = size / book.BOX.size; // px per unit
    // Fully open: the spread, centred on the group's middle
    hero.setGrow(1);
    const open = boxOf(hero);
    expect(open.min.x * k).toBeCloseTo(-slot.width / 2, 0);
    expect(open.max.x * k).toBeCloseTo(slot.width / 2, 0);
    expect(open.min.y * k).toBeCloseTo(-slot.height / 2, 0);
    expect(open.max.y * k).toBeCloseTo(slot.height / 2, 0);
    expect(open.max.z).toBeLessThanOrEqual(0.01); // lying flat: nothing in front of its pages
    // Closed: one page, centred, matching letterBounds (drawing units, y down)
    hero.setGrow(0);
    const closed = boxOf(hero), lb = hero.letterBounds();
    expect(closed.min.x).toBeCloseTo(lb.left - book.BOX.cx, 1);
    expect(closed.max.x).toBeCloseTo(lb.right - book.BOX.cx, 1);
    expect(closed.max.y).toBeCloseTo(book.BOX.cy - lb.top, 1);
    expect(closed.min.y).toBeCloseTo(book.BOX.cy - lb.bottom, 1);
    const page = slot.upward ? { w: slot.width, h: slot.height / 2 } : { w: slot.width / 2, h: slot.height };
    expect((lb.right - lb.left) * k).toBeCloseTo(page.w, 0);
    expect((lb.bottom - lb.top) * k).toBeCloseTo(page.h, 0);
    expect(closed.max.z - closed.min.z).toBeGreaterThan(1); // a real, thick book
    expect(() => hero.dispose()).not.toThrow();
  });
}

test('it lands facing the visitor, after spinning in, and never spins once landed', () => {
  expect(book.LANDING).toEqual({ faceFront: true, spinIn: 1 });
});

test('fitting it to a new slot (a resize) reshapes it', () => {
  const hero = book.createHero(THREE, { color: '#d6232c' });
  hero.fit(SLOTS['wide (opens sideways)']);
  hero.setGrow(1);
  hero.fit({ width: 600, height: 600, upward: false });
  const b = boxOf(hero), k = 600 / book.BOX.size;
  expect((b.max.y - b.min.y) * k).toBeCloseTo(600, 0);
  hero.dispose();
});
