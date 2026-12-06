// The bookmark ribbon: the About Enter control. It hangs from the bottom of the
// book; pull it down far enough and let go (or just tap it) to fire. A short pull
// springs back. It is a real <button>, so Enter and Space fire it too.
import { wireDrag } from './drag.js';

const REACH = 56; // px of downward pull that counts as far enough
const SLIDE = 0.8; // the tail slides out a bit less than the hand moves

/** The ribbon button and its hint, to put inside the book's spread slot. */
export function buildRibbon(label) {
  const button = document.createElement('button');
  button.className = 'ribbon';
  button.type = 'button';
  button.setAttribute('aria-label', label);
  button.innerHTML = '<span class="ribbon-tail" aria-hidden="true"></span>';
  const hint = document.createElement('span');
  hint.className = 'ribbon-hint';
  hint.setAttribute('aria-hidden', 'true');
  hint.textContent = 'pull the ribbon ↓';
  return { button, hint };
}

/** Wire the ribbon. onFire is called once per pull; the ribbon springs back by itself. */
export function wireRibbon(button, onFire) {
  // The tail slides further out of the book as it is pulled
  const show = (amount) => button.style.setProperty('--pull', `${amount * REACH * SLIDE}px`);
  return wireDrag(button, {
    progress: (dx, dy) => dy / REACH, // only down counts
    show,
    fire: () => { show(0); onFire(); },
  });
}
