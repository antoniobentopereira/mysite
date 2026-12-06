// The About book's open pages (HTML): three spreads of two pages each, and the
// ways to turn them (‹ › buttons, three dots, swipe, ← → via turn()).
//
// Wide screens: left page | right page. Phones: a notepad, top page over bottom page.
// Turning forward flips the right page over to the left (phones: the bottom page
// flips up); back reverses it. The flip is a "leaf": a copy of the turning page
// (front) and of the page that lands (back), rotated in CSS 3D over the two spreads
// stacked underneath. Reduced motion: the spread changes at once.

export const SPREADS = [
  { name: 'hi', label: 'Hi' },
  { name: 'photos', label: 'Photos' },
  { name: 'facts', label: 'Cool facts' },
];
// The book's layout choices (the About block's look; the tuning panel offers these).
// The first of each is what a missing or unknown value falls back to.
export const LOOK_OPTIONS = {
  hi: [['stats-left', 'Stats left'], ['stats-right', 'Stats right']],
  photos: [['pair', 'Side by side'], ['overlap', 'Overlapping'], ['stagger', 'Staggered']],
  facts: [['list', 'Numbered list'], ['notes', 'Handwritten notes']],
  paper: [['plain', 'Plain'], ['lined', 'Lined'], ['dotted', 'Dotted']],
};
const pick = (key, value) => (LOOK_OPTIONS[key].some(([v]) => v === value) ? value : LOOK_OPTIONS[key][0][0]);
const labelOf = Object.fromEntries(SPREADS.map((s) => [s.name, s.label]));
const FLIP_MS = 650;
const SWIPE_PX = 40;
const wide = matchMedia('(min-width: 761px)'); // keep in sync with reveal.css
const reduced = matchMedia('(prefers-reduced-motion: reduce)');

/** Whole years from a birth date ('YYYY-MM-DD') to today. */
export function ageOn(born, today = new Date()) {
  const [y, m, d] = born.split('-').map(Number);
  const hadBirthday = today.getMonth() + 1 > m || (today.getMonth() + 1 === m && today.getDate() >= d);
  return today.getFullYear() - y - (hadBirthday ? 0 : 1);
}

const make = (tag, props = {}, ...kids) => {
  const el = Object.assign(document.createElement(tag), props);
  el.append(...kids);
  return el;
};
const page = (side, ...kids) => make('div', { className: `book-page page-${side}` }, ...kids);
// A fact is a string, or { text, link: { word, href } }: that word links out (new tab)
function fact(f) {
  if (typeof f === 'string') return make('li', { textContent: f });
  const at = f.text.indexOf(f.link.word);
  if (at < 0) return make('li', { textContent: f.text });
  const a = make('a', { href: f.link.href, target: '_blank', rel: 'noopener', textContent: f.link.word });
  return make('li', {}, f.text.slice(0, at), a, f.text.slice(at + f.link.word.length));
}
const factList = (facts, start) => make('ol', { className: 'facts', start }, ...facts.map(fact));

/** The two pages of each spread, from the Destination's spread content and the Hi layout. */
function pagesFor(content, hiLayout) {
  const { hi, photos, facts } = content;
  const stats = make('dl', { className: 'stats' }, ...[
    ['Name', hi.name],
    ['Age', String(ageOn(hi.born))],
    ['Height', hi.height],
    ['Weight', hi.weight],
    ['Lives in', hi.livesIn],
  ].map(([t, v]) => make('div', {}, make('dt', { textContent: t }), make('dd', { textContent: v }))));
  // A photo taped in: a print with a strip of tape on each corner (its tilt is CSS).
  // Built when the Reveal opens, so the photos load then, not with the homepage.
  const tape = (corner) => make('span', { className: `tape tape-${corner}` });
  const spot = (p) => make('figure', { className: 'photo-spot' },
    make('div', { className: 'photo-frame' },
      make('img', { src: p.src, alt: p.alt, decoding: 'async', draggable: false }),
      ...['tl', 'tr', 'bl', 'br'].map(tape)),
    ...(p.caption ? [make('figcaption', { textContent: p.caption })] : []));
  return {
    hi: (() => {
      const words = [make('h2', { textContent: hi.hello }), make('p', { textContent: hi.paragraph })];
      return hiLayout === 'stats-right' ? [page('left', ...words), page('right', stats)] : [page('left', stats), page('right', ...words)];
    })(),
    photos: [
      page('left', make('h2', { className: 'sr-only', textContent: labelOf.photos }),make('div', { className: 'photos' }, ...photos.slice(0, 2).map(spot))),
      page('right', make('div', { className: 'photos' }, ...photos.slice(2, 4).map(spot))),
    ],
    facts: [
      page('left', make('h2', { textContent: labelOf.facts }),factList(facts.slice(0, 2), 1)),
      page('right', factList(facts.slice(2, 5), 3)),
    ],
  };
}

/**
 * Build the book's spread slot. look: its layout (see LOOK_OPTIONS; tilt is a
 * number). onTurn(name) is called whenever the current spread changes.
 * Returns { el, current(), turn(delta), go(index), setLook(look) }.
 */
export function buildBook(content, { look = {}, onTurn = () => {} } = {}) {
  const el = make('section', { className: 'reveal-spread' });
  const stack = make('div', { className: 'spreads' });
  const spreads = SPREADS.map(({ name, label }) => {
    const s = make('div', { className: 'spread' });
    s.dataset.spread = name;
    s.setAttribute('role', 'group');
    s.setAttribute('aria-label', label);
    stack.append(s);
    return s;
  });

  const button = (cls, label, text) => {
    const b = make('button', { type: 'button', className: cls, textContent: text });
    b.setAttribute('aria-label', label);
    return b;
  };
  const prev = button('book-turn', 'Previous page', '‹');
  const next = button('book-turn', 'Next page', '›');
  const dots = SPREADS.map(({ label }, i) => {
    const d = button('book-dot', label, '');
    d.addEventListener('click', () => go(i));
    return d;
  });
  prev.addEventListener('click', () => turn(-1));
  next.addEventListener('click', () => turn(1));
  const nav = make('nav', { className: 'book-nav' }, prev, ...dots, next);
  nav.setAttribute('aria-label', 'Pages');
  el.append(stack, nav);

  let index = 0;
  let leaf = null; // the page being flipped, while it flips
  let hiLayout = null; // the Hi layout the pages are built with
  setLook(look);
  show();

  // The layout: photos, facts and paper are CSS (data attributes, which the
  // turning leaf's copies also pick up); the Hi layout swaps its pages round
  function setLook(next = {}) {
    for (const key of ['photos', 'facts', 'paper']) el.dataset[key] = pick(key, next[key]);
    const tilt = Number(next.tilt);
    el.style.setProperty('--photo-tilt', String(Number.isFinite(tilt) ? tilt : 1));
    const hi = pick('hi', next.hi);
    if (hi === hiLayout) return;
    leaf?.finish();
    hiLayout = hi;
    const pages = pagesFor(content, hi);
    spreads.forEach((s, i) => s.replaceChildren(...pages[SPREADS[i].name]));
  }

  // Show the current spread, and the controls to match. Ends don't wrap around:
  // their button stays focusable but does nothing (aria-disabled).
  function show() {
    spreads.forEach((s, i) => s.classList.toggle('is-current', i === index));
    dots.forEach((d, i) => (i === index ? d.setAttribute('aria-current', 'true') : d.removeAttribute('aria-current')));
    prev.setAttribute('aria-disabled', String(index === 0));
    next.setAttribute('aria-disabled', String(index === SPREADS.length - 1));
  }

  function go(to) {
    if (to < 0 || to >= SPREADS.length || to === index) return;
    leaf?.finish(); // a flip still playing ends at once
    const from = index;
    index = to;
    if (!reduced.matches) flip(spreads[from], spreads[to], to > from);
    show();
    onTurn(SPREADS[index].name);
  }
  const turn = (delta) => go(index + delta);

  // The turning page rotates over its fold: the spine (wide) or the notepad's
  // middle (phones). Underneath, the page it uncovers already shows, and the page
  // it lands on stays hidden until it is covered.
  function flip(from, to, forward) {
    const [turning, landing] = forward ? [1, 0] : [0, 1]; // page index in the spread
    const axis = wide.matches ? 'Y' : 'X';
    // Forward on wide screens: the right page rises toward the visitor and over to the left
    const end = { Y: forward ? -180 : 180, X: forward ? 180 : -180 }[axis];
    const el = make('div', { className: `leaf leaf-${axis} ${forward ? 'is-forward' : 'is-back'}` },
      make('div', { className: 'leaf-face' }, from.children[turning].cloneNode(true)),
      make('div', { className: 'leaf-face leaf-back' }, to.children[landing].cloneNode(true)));
    el.setAttribute('aria-hidden', 'true');
    el.inert = true;
    from.classList.add('is-under');
    to.children[landing].classList.add('is-hidden');
    stack.append(el);
    const anim = el.animate([{ transform: `rotate${axis}(0deg)` }, { transform: `rotate${axis}(${end}deg)` }], { duration: FLIP_MS, easing: 'cubic-bezier(0.45, 0, 0.25, 1)' });
    const done = () => {
      if (leaf !== handle) return;
      leaf = null;
      el.remove();
      from.classList.remove('is-under');
      to.children[landing].classList.remove('is-hidden');
    };
    const handle = { finish: () => { anim.cancel(); done(); } };
    leaf = handle;
    anim.finished.then(done, () => {});
  }

  // Swipe (touch and pen, not the mouse): left or up goes forward, right or down goes back
  let start = null;
  stack.addEventListener('pointerdown', (e) => { start = e.pointerType === 'mouse' ? null : { x: e.clientX, y: e.clientY }; });
  stack.addEventListener('pointercancel', () => { start = null; });
  stack.addEventListener('pointerup', (e) => {
    if (!start) return;
    const dx = e.clientX - start.x, dy = e.clientY - start.y;
    start = null;
    if (Math.max(Math.abs(dx), Math.abs(dy)) < SWIPE_PX) return;
    turn((Math.abs(dx) > Math.abs(dy) ? dx : dy) < 0 ? 1 : -1);
  });

  return { el, current: () => SPREADS[index].name, turn, go, setLook };
}
