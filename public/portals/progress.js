// The progress bar: The Case's Enter control, styled after an application's
// progress steps (Questions ✓ → Case ② → Interview 1 → Interview 2 → Results).
// Only the Case step does anything. It is a real link to the Destination, so in
// the simple Reveal it is just a link. In the 3D Reveal it uses the lever's
// drag-or-tap pattern: drag the line end from Questions into the Case box, tap
// it, or press Enter or Space. Then a check stamps in, the line goes solid,
// "Opening Bash…" shows, and onFire() leaves for the Destination.
import { wireDrag } from './drag.js';

const STUB = 0.18; // share of the Questions → Case line already drawn at rest (the line end to drag)
const STAMP_MS = 520; // the stamp (0.32 s in reveal.css) is seen, and held a beat, before leaving

/** enter: { steps, current (index of the Case step), label, hint, opening }, url: where it goes. */
export function buildProgress(enter, url) {
  const el = document.createElement('div');
  el.className = 'progress';
  el.dataset.opening = enter.opening; // shown once ticked
  const step = (name, i) => {
    const s = document.createElement('span');
    s.className = `progress-step ${i < enter.current ? 'is-done' : i === enter.current ? 'is-current' : 'is-todo'}`;
    s.innerHTML = '<span class="progress-box"></span><span class="progress-label"></span>';
    s.querySelector('.progress-box').textContent = i < enter.current ? '✓' : String(i + 1);
    s.querySelector('.progress-label').textContent = name;
    return s;
  };
  const line = (cls) => {
    const l = document.createElement('span');
    l.className = `progress-line ${cls}`;
    return l;
  };
  const hint = document.createElement('p');
  hint.className = 'progress-hint';
  hint.setAttribute('aria-live', 'polite'); // "Opening Bash…" is announced
  hint.textContent = enter.hint;
  const bar = document.createElement('div');
  bar.className = 'progress-bar';
  enter.steps.forEach((name, i) => {
    if (i !== enter.current) {
      if (i > 0) bar.append(line(i < enter.current ? 'is-solid' : 'is-dashed'));
      bar.append(step(name, i));
      return;
    }
    // The control: the line into the Case box, and the box itself
    const link = document.createElement('a');
    link.className = 'progress-case';
    link.href = url;
    link.draggable = false;
    link.setAttribute('aria-label', enter.label);
    const into = line('is-into');
    into.innerHTML = '<span class="progress-fill"></span>';
    link.append(into, step(name, i));
    link.querySelector('.progress-box').insertAdjacentHTML('beforeend', '<span class="progress-check" aria-hidden="true">✓</span>');
    bar.append(link);
  });
  el.append(hint, bar);
  return el;
}

/** Wire the bar built by buildProgress. onFire is called once per tick; reset() unticks it. */
export function wireProgress(el, onFire) {
  const link = el.querySelector('.progress-case');
  const into = el.querySelector('.progress-line.is-into');
  const hint = el.querySelector('.progress-hint');
  const hintText = hint.textContent;
  const simple = () => !link.closest('.reveal')?.classList.contains('is-3d');
  let fired = false, timer = 0;
  const fill = (amount) => link.style.setProperty('--fill', STUB + (1 - STUB) * amount);

  // In the simple Reveal it is just a link: no drag (registered before wireDrag, so it stops it)
  link.addEventListener('pointerdown', (e) => { if (simple()) e.stopImmediatePropagation(); });
  // In the 3D Reveal the tick takes over from the link; in the simple one the link just goes
  link.addEventListener('click', (e) => { if (!simple()) e.preventDefault(); });
  // Space ticks it too (a link only answers Enter)
  link.addEventListener('keydown', (e) => {
    if (e.key !== ' ') return;
    e.preventDefault(); // don't scroll
    link.click();
  });

  const control = wireDrag(link, {
    // Forward = to the right, along the line
    progress: (dx) => dx / into.offsetWidth,
    show: fill,
    fire: () => {
      if (simple() || fired) return;
      fired = true;
      fill(1);
      link.classList.add('is-ticked'); // the check stamps in, the line is solid
      hint.textContent = el.dataset.opening;
      timer = setTimeout(onFire, STAMP_MS); // reduced motion never gets here: it uses the simple Reveal
    },
    fireMidDrag: true, // ticks the moment the line reaches the box
  });

  return {
    reset() {
      clearTimeout(timer);
      fired = false;
      link.classList.remove('is-ticked');
      hint.textContent = hintText;
      control.reset();
    },
  };
}
