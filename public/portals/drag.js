// The drag-or-tap pattern shared by the Enter controls: the lever (lever.js), the
// ribbon (ribbon.js) and The Case's progress bar (progress.js).

const TAP_PX = 6; // moving less than this counts as a tap

/**
 * Wire a real <button> (or a link: progress.js adds Space itself). progress(dx, dy) turns a drag into a share of the full
 * pull (1 = far enough); show(amount) draws it; fire() is called once per press.
 * A tap (barely moving) fires; letting go early springs back (show(0)).
 * fireMidDrag: fire the moment the pull reaches 1, else only when let go there.
 * Keyboard (Enter / Space) fires too. Returns { reset }.
 */
export function wireDrag(el, { progress, show, fire, fireMidDrag = false }) {
  let startX = 0, startY = 0, moved = 0, amount = 0, active = false;
  const stop = () => { active = false; el.classList.remove('dragging'); };
  const reset = () => { stop(); amount = 0; show(0); }; // back to rest, springily
  const go = () => { stop(); amount = 0; fire(); };
  show(0);

  el.addEventListener('pointerdown', (e) => {
    if (e.button !== 0) return;
    active = true; moved = 0; amount = 0; startX = e.clientX; startY = e.clientY;
    el.setPointerCapture(e.pointerId);
    el.classList.add('dragging');
  });
  el.addEventListener('pointermove', (e) => {
    if (!active) return;
    const dx = e.clientX - startX, dy = e.clientY - startY;
    moved = Math.max(moved, Math.hypot(dx, dy));
    amount = Math.min(Math.max(progress(dx, dy), 0), 1);
    show(amount);
    if (fireMidDrag && amount >= 1) go();
  });
  el.addEventListener('pointerup', () => {
    if (!active) return;
    if (moved < TAP_PX || amount >= 1) go();
    else reset(); // let go early: spring back
  });
  el.addEventListener('pointercancel', reset);
  // Keyboard (Enter / Space) gives a click with detail 0; pointer clicks are handled above
  el.addEventListener('click', (e) => { if (e.detail === 0) go(); });

  return { reset };
}
