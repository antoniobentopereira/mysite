// The arcade lever: the Norte Enter control (feel ported from the prototype).
// Drag the ball to the right (up or down, both count) past the threshold, or just
// tap it, to fire.
// Releasing a drag early springs it back. It is a real <button>, so Enter and
// Space fire it too.
import { wireDrag } from './drag.js';

const THROW = 0.7; // drag distance for a full push, as a share of the lever's width
const MAX_TILT = 45; // degrees

export function buildLever(label) {
  const el = document.createElement('div');
  el.className = 'lever-wrap';
  el.innerHTML = `
    <button class="lever" type="button">
      <span class="lever-box"></span><span class="lever-stick"><span class="lever-ball"></span></span>
    </button>
    <span class="lever-label" aria-hidden="true">Push to<br>launch ↗</span>`;
  el.querySelector('.lever').setAttribute('aria-label', label);
  return el;
}

/** Wire a lever button. onFire is called once per push; reset() puts it back upright. */
export function wireLever(lever, onFire) {
  const tilt = (amount) => lever.style.setProperty('--tilt', `${amount * MAX_TILT}deg`);
  return wireDrag(lever, {
    // Forward = to the right; going up or down on the way helps either way
    progress: (dx, dy) => (dx > 0 ? dx + Math.abs(dy) : 0) / (lever.offsetWidth * THROW),
    show: tilt,
    fire: () => { tilt(1); onFire(); },
    fireMidDrag: true, // the lever fires the moment it is fully pushed
  });
}
