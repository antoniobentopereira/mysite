// Reveal controller: the only module the homepage talks to.
//
// Phases: rest -> intro -> open -> (leaving | closing) -> rest
//   intro:   the Reveal is appearing (a click skips to open)
//   open:    fully shown, waiting for the visitor
//   leaving: the visitor chose to enter the Destination
//   closing: going back to the homepage
//
// The current state is published on <html> as data attributes, so tests (and CSS)
// can see it: data-reveal-phase, data-reveal-destination, data-reveal-fallback, and
// for a book Destination (About) data-reveal-spread: hi, photos or facts (hi on each open),
// and data-reveal-song: the song playing (djavan, hermeto) or empty.
//
// Two versions of the Reveal share the same HTML stage (close button, word, card
// or, for a book Destination like About, the spread slot, and the Enter control):
//   3D:     a Three.js scene under the stage plays the full choreography (scene.js).
//   simple: brown background, word, card, quick fade. Used for reduced motion, or
//           when the 3D one can't run (libraries didn't load, no WebGL).
import { destinationFor } from './destinations.js';
import { buildLever, wireLever } from './lever.js';
import { buildRibbon, wireRibbon } from './ribbon.js';
import { buildProgress, wireProgress } from './progress.js';
import { TIMINGS, timeline, CLOSE_MS } from './choreography.js';
import { loadLibs } from './libs.js';
import { buildBook } from './book.js';
import { createMusic } from './music.js';

const FADE_MS = 220; // keep in sync with the transition in reveal.css
const LAUNCH_MS = 300; // simple Reveal: the lever's push is seen before the page goes to the Destination
const CLOSE_MAX_MS = CLOSE_MS + 450; // never wait longer than this for the scene's reassembly
const SLOW_LOAD_MS = 800; // libraries not here by then (first visit, slow network): simple Reveal
// Gravity mode: 'zerog' (Tokens float) or 'toy' (Toy box: they fall and pile up).
// Toy box works but is hidden from visitors; switch it here to try it.
const GRAVITY_MODE = 'zerog';

const root = document.documentElement;
const reduced = matchMedia('(prefers-reduced-motion: reduce)');
let phase = 'rest';
let current = null; // name of the open Destination
let stage = null; // the Reveal's HTML element
let scene = null; // the 3D scene, once it is running
let fallback = false; // using the simple Reveal
let timers = [];
let closing = null; // promise while closing
let enterControl = null; // the open Reveal's Enter control (the lever, a book's ribbon, or The Case's progress bar)
let book = null; // a book Destination's open pages (book.js)
let music = null; // the open Reveal's songs (held Tokens play theirs)
let onClose = () => {}; // the open Reveal's close-button handler (kept for replay)

publish();

export const getPhase = () => phase;
export const getDestination = () => current;

function publish() {
  root.dataset.revealPhase = phase;
  root.dataset.revealDestination = current || '';
  root.dataset.revealFallback = String(current ? fallback : false);
  root.dataset.revealSpread = book ? book.current() : ''; // a book Destination's open spread
  root.dataset.revealSong = music?.playing() ?? '';
  root.classList.toggle('revealing', phase !== 'rest');
}

const later = (fn, ms) => timers.push(setTimeout(fn, ms));
const clearTimers = () => { timers.forEach(clearTimeout); timers = []; };

/**
 * Open a Destination's Reveal. Only works from rest.
 * options.instant: skip the intro (direct #norte links, coming back with Back).
 * options.onRequestClose: called when the visitor presses the close button.
 */
export function open(name, { instant = false, onRequestClose = () => {} } = {}) {
  const dest = destinationFor(name);
  if (!dest || phase !== 'rest') return false;
  current = name;
  onClose = onRequestClose;
  phase = 'intro';
  fallback = reduced.matches;
  music = createMusic({ onChange: publish });
  stage = buildStage(name, dest, onRequestClose);
  stage.classList.toggle('is-3d', !fallback);
  document.body.append(stage);
  document.querySelector('main')?.setAttribute('inert', '');
  stage.querySelector('.reveal-close').focus({ preventScroll: true });
  publish();

  if (instant) finishIntro();
  else {
    stage.offsetWidth; // start from the hidden state so the fade plays
    stage.classList.add('is-shown');
    if (fallback) later(finishIntro, FADE_MS);
  }
  if (!fallback) {
    // Callbacks from this open must not touch a later one (close and reopen while loading)
    const mine = stage;
    const ifStill = (fn) => (...args) => { if (stage === mine) fn(...args); };
    setTimeout(ifStill(() => { if (!scene) useFallback(); }), SLOW_LOAD_MS);
    // The scene draws the letters in the homepage font, so it waits for it too
    loadLibs().then(async (libs) => {
      await document.fonts.ready;
      // The Hero's own code, and each 3D Token's (a 'model' Token whose code isn't
      // written yet still points at a stand-in sticker, and is drawn as one)
      const [hero, ...models] = await Promise.all([
        import(dest.hero.src),
        ...dest.tokens.map((t) => (t.kind === 'model' && t.src.endsWith('.js') ? import(t.src) : null)),
      ]);
      return { ...libs, hero, models };
    })
      .then(ifStill((libs) => startScene(libs, dest)), ifStill(useFallback));
  }
  return true;
}

// The libraries are here: build the scene, and time the HTML to its choreography
function startScene(libs, dest) {
  if (!stage || fallback || scene || (phase !== 'intro' && phase !== 'open' && phase !== 'leaving')) return;
  const letters = [...document.querySelectorAll('.title .line > span')];
  try {
    scene = createSceneFor(libs, dest, letters);
  } catch {
    scene = null; // no WebGL, say
  }
  if (!scene) { useFallback(); return; }
  stage.before(scene.canvas);
  enterControl?.dress?.(libs.THREE); // the Norte lever becomes a 3D joystick
  if (phase !== 'intro') return;
  const tl = timeline(TIMINGS, dest.tokens.length);
  later(() => stage.classList.add('is-word'), tl.arriveAt);
  later(() => stage.classList.add('is-open'), tl.cardAt);
  later(finishIntro, tl.openAt);
}

function createSceneFor(libs, dest, letters) {
  const songOf = (i) => dest.tokens[i]?.song;
  // scene.js comes with the libraries, so the Rest state never downloads it
  return libs.createScene(libs, {
    color: dest.color,
    letters,
    heroIndex: dest.letterIndex,
    tokens: dest.tokens.map((t, i) => ({ ...t, model: libs.models[i] })),
    hero: libs.hero,
    heroColor: dest.accent,
    heroSpins: dest.hero.spin !== false,
    stage,
    P: TIMINGS,
    mode: GRAVITY_MODE,
    atEnd: phase !== 'intro',
    onFirstFrame: () => {
      root.classList.add('reveal-live'); // the scene now draws the title: hide the HTML one
      stage?.classList.remove('has-backdrop');
    },
    // A book: the HTML spread takes over from the open 3D book, or (closing) hands back
    onHandoff: (open) => stage?.classList.toggle('is-handed', open),
    // A Token with a song plays it while held
    onGrab: (i) => { const song = songOf(i); if (song) music?.play(song); },
    onRelease: (i) => { const song = songOf(i); if (song) music?.release(song.id); },
    isPlaying: (i) => !!songOf(i) && music?.playing() === songOf(i).id,
  });
}

// The 3D Reveal can't run: switch to the simple one
function useFallback() {
  if (!stage || fallback || phase === 'closing') return;
  fallback = true;
  music?.stop(); // the simple Reveal has no Tokens, so no music
  enterControl?.destroy?.(); // and a flat lever
  scene?.destroy();
  scene = null;
  root.classList.remove('reveal-live');
  stage.classList.remove('is-3d', 'has-backdrop');
  publish();
  if (phase === 'intro') { clearTimers(); later(finishIntro, FADE_MS); }
}

/** Jump to the end of the intro. */
export function skip() {
  if (phase !== 'intro') return;
  scene?.finish();
  finishIntro();
}

function finishIntro() {
  clearTimers();
  stage.classList.add('is-shown', 'is-word', 'is-open');
  // Open before the scene is drawing (still loading): give the stage its colour meanwhile
  if (!fallback && !scene) stage.classList.add('has-backdrop');
  phase = 'open';
  publish();
}

/** The visitor is entering the Destination. */
function leave() {
  if (phase !== 'open') return;
  phase = 'leaving';
  publish();
}

/** Fire the Enter control: launch, then go to the Destination. */
function launch() {
  if (phase === 'leaving') return; // already launching (a second press, key repeat)
  if (phase !== 'open') { enterControl?.reset(); return; }
  const { url, enter } = destinationFor(current);
  // "New tab" launch (About): open the Destination next to this page and stay
  // open. Called straight from the press, so popup blockers allow it.
  if (enter.newTab) { window.open(url, '_blank', 'noopener'); flutter(); return; } // flutter: only a book has one
  leave();
  // 3D: the Hero shoots off-screen along its arrow first
  scene?.launch();
  later(() => location.assign(url), scene ? scene.launchMs : LAUNCH_MS);
}

// A book Destination's book gives a small flutter (its ribbon fired). Not for reduced motion.
function flutter() {
  const spread = stage?.querySelector('.reveal-spread');
  if (!spread || reduced.matches) return;
  spread.classList.remove('is-fluttering');
  spread.offsetWidth; // restart it if it is still playing
  spread.classList.add('is-fluttering');
  spread.addEventListener('animationend', () => spread.classList.remove('is-fluttering'), { once: true });
}

/** The page came back from the Destination (browser Back): show the Reveal again, no intro. */
export function resume() {
  if (phase !== 'leaving') return;
  clearTimers(); // restored mid-launch: don't leave again
  enterControl?.reset();
  scene?.land();
  phase = 'open';
  publish();
}

/** Close the Reveal. Resolves once the homepage is back at rest. */
export function close() {
  if (phase === 'rest') return Promise.resolve();
  if (closing) return closing;
  clearTimers();
  music?.stop();
  phase = 'closing';
  publish();
  stage.classList.remove('is-word', 'is-open');
  if (!scene) stage.classList.remove('is-3d', 'is-shown'); // no scene to reassemble: the stage fades out
  // The scene plays the reassembly; a hidden tab pauses it, so don't wait forever
  const done = scene
    ? Promise.race([scene.close(), new Promise((r) => setTimeout(r, CLOSE_MAX_MS))])
    : new Promise((r) => setTimeout(r, FADE_MS));
  closing = done.then(() => {
    closing = null;
    teardown();
  });
  return closing;
}

// Remove the Reveal at once: back to rest
function teardown() {
  clearTimers();
  scene?.destroy();
  scene = null;
  root.classList.remove('reveal-live');
  stage.remove();
  stage = null;
  enterControl?.reset(); // drop a tick still waiting to launch
  enterControl?.destroy?.(); // the lever's 3D view lets go of its WebGL
  enterControl = null;
  book = null;
  music?.stop();
  music = null;
  document.removeEventListener('keydown', onBookKey);
  current = null;
  fallback = false;
  document.querySelector('main')?.removeAttribute('inert');
  phase = 'rest';
  publish();
}

/**
 * Tuning panel only: play the open Reveal again from the start, with the
 * current tuning values. False if no Reveal is showing.
 */
export function replay() {
  if (phase !== 'intro' && phase !== 'open') return false;
  const name = current;
  teardown();
  open(name, { onRequestClose: onClose });
  return true;
}

/** Tuning panel only: a value that works live (e.g. hitbox tightness) changed. */
export const retune = () => scene?.retune();

/**
 * Tuning panel only: the open Destination's colours or book layout changed (its
 * settings block was edited). Shows them at once: the stage, the word, the book's
 * pages, and in the 3D Reveal the burst and the Hero.
 */
export function restyle() {
  if (!stage || phase === 'closing') return;
  const dest = destinationFor(current);
  setColours(stage, dest);
  book?.setLook(dest.look);
  scene?.restyle?.({ color: dest.color, heroColor: dest.accent });
}

// ---------- The HTML stage ----------
function buildStage(name, dest, onRequestClose) {
  const el = document.createElement('div');
  el.className = 'reveal';
  el.dataset.dest = name;
  el.setAttribute('role', 'dialog');
  el.setAttribute('aria-modal', 'true');
  el.setAttribute('aria-label', dest.title);
  setColours(el, dest);
  el.innerHTML = `
    <button class="reveal-close" type="button" aria-label="Close">✕</button>
    <div class="reveal-hero" aria-hidden="true"></div>
    <p class="reveal-word" aria-hidden="true"></p>`;
  // A card, or (a book Destination) the spread slot: the open book's pages
  if (dest.spread) {
    el.classList.add('is-book');
    book = buildBook(dest.spread, { look: dest.look, onTurn: publish });
    el.append(book.el);
    document.addEventListener('keydown', onBookKey);
  } else el.append(buildCard(dest.card));
  // The lever is its own big object next to the card, not inside it
  if (dest.enter?.kind === 'lever') {
    const control = buildLever(dest.enter.label);
    el.append(control);
    enterControl = wireLever(control.querySelector('.lever'), launch);
  }
  // The ribbon hangs from the bottom of the book (pull it down, tap, Enter or Space)
  if (dest.enter?.kind === 'ribbon') {
    const { button, hint } = buildRibbon(dest.enter.label);
    el.querySelector('.reveal-spread').append(button, hint);
    enterControl = wireRibbon(button, launch);
  }
  // The progress bar sits in the card, under its text (tick the Case step to enter)
  if (dest.enter?.kind === 'progress') {
    const control = buildProgress(dest.enter, dest.url);
    el.querySelector('.reveal-card').append(control);
    enterControl = wireProgress(control, launch);
  }
  // A video link as a tear-off stub at the bottom of the card (The Case)
  if (dest.video && !dest.spread) el.querySelector('.reveal-card').append(buildVideo(dest.video));
  // A Destination whose Hero is its word (The Case) has a real heading instead:
  // visually hidden while the 3D Hero shows it, plain text in the simple version
  if (dest.heading) {
    const h = document.createElement('h2');
    h.className = 'reveal-heading';
    h.textContent = dest.heading;
    el.querySelector('.reveal-word').after(h);
  }
  // The word spells out letter by letter (in the 3D Reveal)
  const word = el.querySelector('.reveal-word');
  [...(dest.word ?? '')].forEach((c, j) => {
    const s = document.createElement('span');
    s.className = 'w';
    s.style.setProperty('--j', j);
    s.textContent = c;
    word.append(s);
  });

  el.querySelector('.reveal-close').addEventListener('click', onRequestClose);
  // Tokens are grabbed on the stage (mouse and touch events). A press on the
  // close button, the card (or spread) or the lever is theirs: it never grabs a Token too,
  // and the end of a tap stays theirs (the physics would cancel its click).
  // (Of the lever, only its red ball takes presses, see reveal.css.)
  el.querySelectorAll('.reveal-close, .reveal-card, .reveal-spread, .lever-ball').forEach((part) => {
    ['mousedown', 'touchstart', 'touchend'].forEach((n) => part.addEventListener(n, (e) => e.stopPropagation(), { passive: true }));
  });
  // A click or tap during the intro only skips to the end (it doesn't also
  // press the lever or the ribbon, say)
  let skipped = false; // this press skipped the intro: its click is not a press either
  el.addEventListener('pointerdown', (e) => {
    skipped = phase === 'intro';
    if (!skipped) return;
    skip();
    e.stopPropagation();
  }, true);
  el.addEventListener('click', (e) => {
    // Keyboard clicks (detail 0) are never a skip; ✕ still closes even mid-intro
    if (skipped && e.detail > 0 && !e.target.closest('.reveal-close')) e.stopPropagation();
    skipped = false;
  }, true);
  return el;
}

function setColours(el, dest) {
  el.style.setProperty('--reveal-bg', dest.color);
  el.style.setProperty('--reveal-accent', dest.accent);
  el.style.setProperty('--reveal-shade', dest.shade);
}

function buildCard(card) {
  const el = document.createElement('section');
  el.className = 'reveal-card';
  el.innerHTML = '<p class="reveal-kicker"></p><h2></h2><p class="reveal-summary"></p>';
  el.querySelector('.reveal-kicker').textContent = card.kicker;
  el.querySelector('h2').textContent = card.title;
  el.querySelector('.reveal-summary').textContent = card.summary;
  return el;
}

function buildVideo(video) {
  const a = document.createElement('a');
  a.className = 'reveal-video';
  a.href = video.href;
  a.target = '_blank';
  a.rel = 'noopener';
  a.innerHTML = '<span class="reveal-video-play" aria-hidden="true"></span><span class="reveal-video-text"><strong></strong><small></small></span>';
  a.querySelector('strong').textContent = video.title;
  a.querySelector('small').textContent = video.note;
  return a;
}

// ← → turn the open book's pages (not while typing in a field, e.g. the tuning panel)
function onBookKey(e) {
  if (!book || phase !== 'open' || e.ctrlKey || e.metaKey || e.altKey) return;
  if (e.target.closest?.('input, textarea, select, [contenteditable]')) return;
  if (e.key === 'ArrowRight') book.turn(1);
  else if (e.key === 'ArrowLeft') book.turn(-1);
  else return;
  e.preventDefault();
}
