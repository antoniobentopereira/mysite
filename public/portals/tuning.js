// Tuning panel: Antonio's sliders for the Reveal's feel. Only loaded when the
// site runs locally (see local.js); visitors never download it.
//
// Changing a slider edits the shared TIMINGS (choreography.js) and saves it in
// this browser. Most values show on Replay; drag, gravity, hitbox tightness and
// the idle charge change live. Save writes them into TIMINGS in choreography.js
// (through the local server, tests/serve.js), so they become the site's
// defaults once committed and deployed. Reset drops unsaved changes.
//
// The About section tries out About's colours and book layout, live on the open
// About Reveal. Those choices stay in this browser only (Save leaves them alone):
// the winners are written into the About block in destinations.js by hand.
// The Case section does the same for The Case's colours (background, card, Hero).
import { TIMINGS } from './choreography.js';
import { DESTINATIONS } from './destinations.js';
import { LOOK_OPTIONS } from './book.js';
import * as reveal from './reveal.js';

const SAVED = 'portal-tune'; // the values (JSON)
const SAVED_ABOUT = 'portal-tune-about'; // About's colours and layout (JSON)
const SAVED_CASE = 'portal-tune-case'; // The Case's colours (JSON)
const HIDDEN = 'portal-tune-hidden'; // '1' when T hid the panel

const SLIDERS = [
  // key, label, min, max, step, description
  ['burst', 'Colour burst (ms)', 200, 2000, 50, 'How long the circle of colour takes to fill the screen.'],
  ['morphStart', 'Delay before chain (ms)', 0, 1500, 50, 'Pause after the click before the first letter flips.'],
  ['stagger', 'Chain stagger (ms)', 30, 500, 10, 'Gap between one letter flipping and the next.'],
  ['morphDur', 'Flip duration (ms)', 150, 1500, 10, 'How long each letter takes to flip into its Token.'],
  ['hold', 'Hold before explosion (ms)', 0, 2500, 50, 'Pause with all Tokens in place before they blast out.'],
  ['speed', 'Explosion speed', 2, 40, 1, 'How hard the Tokens are thrown outward.'],
  ['spread', 'Explosion spread (deg)', 0, 180, 5, "Random wobble added to each Token's direction."],
  ['shrink', 'Shrink to size (ms)', 50, 1500, 25, 'How fast Tokens go from letter size to Token size.'],
  ['heroFly', 'Hero fly-in (ms)', 300, 2500, 50, 'How long the Hero (the N) takes to fly to its spot.'],
  ['heroDelay', 'Hero delay after explosion (ms)', 0, 1500, 50, 'Wait after the explosion before the Hero moves.'],
  ['spinDelay', 'Hero spin delay (ms)', 0, 5000, 100, 'Wait after the intro has finished before the Hero starts spinning.'],
  ['spinSpeed', 'Hero spin speed (deg/s)', 0, 360, 5, 'Live. How fast the Hero spins once it has started (0 = still).'],
  ['heroTilt', 'Hero tilt back (deg)', -45, 45, 1, 'Live. How far the Hero leans back (negative: its top away from you; 0: upright).'],
  ['drag', 'Air drag x1000 (Zero-g)', 0, 40, 1, 'Live. How quickly floating Tokens slow down.'],
  ['solidInset', 'Hitbox tightness (px)', -20, 60, 2, "Live. Shrinks the card's hitbox: higher = Tokens tuck further behind it."],
  ['zap', 'Idle charge every ~ (s)', 1, 12, 0.5, 'Live (from the next one). Average time between charges on N.'],
  ['gravity', 'Gravity (Toy box)', 0.1, 3, 0.1, 'Live. How strongly Tokens fall. Toy box only, which is hidden for now.'],
];

const read = (key) => { try { return localStorage.getItem(key); } catch { return null; } };
const write = (key, value) => { try { if (value === null) localStorage.removeItem(key); else localStorage.setItem(key, value); } catch {} };

// Saved values replace the defaults straight away, before any Reveal plays
try {
  const saved = JSON.parse(read(SAVED) || '{}');
  for (const k of Object.keys(TIMINGS)) if (typeof saved[k] === 'number') TIMINGS[k] = saved[k];
} catch {} // broken JSON: keep the defaults

// ---------- About: colours and book layout ----------
const ABOUT = DESTINATIONS.about;
// Background (burst), book, shade
const PRESETS = [
  ['lilac + red', '#b79ae6', '#d6232c', '#8e2a9c'],
  ['yellow + blue', '#f2b705', '#0f6f9e', '#3b3b14'],
  ['green + orange', '#14803c', '#f08a1c', '#3b3b14'],
  ['blue + yellow', '#0f6f9e', '#f2b705', '#d6232c'],
  ['purple + lilac', '#8e2a9c', '#b79ae6', '#3b3b14'],
];
const COLOURS = [['color', 'Background'], ['accent', 'Book'], ['shade', 'Shade']];
const LAYOUTS = [['hi', 'Hi spread'], ['photos', 'Photos spread'], ['facts', 'Facts spread'], ['paper', 'Paper']];
const isHex = (v) => typeof v === 'string' && /^#[0-9a-f]{6}$/i.test(v);
try {
  const saved = JSON.parse(read(SAVED_ABOUT) || '{}');
  for (const [k] of COLOURS) if (isHex(saved[k])) ABOUT[k] = saved[k];
  for (const [k] of LAYOUTS) if (LOOK_OPTIONS[k].some(([v]) => v === saved.look?.[k])) ABOUT.look[k] = saved.look[k];
  if (typeof saved.look?.tilt === 'number') ABOUT.look.tilt = saved.look.tilt;
} catch {}
const saveAbout = () => {
  const { color, accent, shade, look } = ABOUT;
  write(SAVED_ABOUT, JSON.stringify({ color, accent, shade, look }));
};

// One colour picker for a Destination's colour: editing it calls changed()
function colourRow(dest, k, label, changed) {
  const row = document.createElement('label');
  row.className = 'tune-colour';
  row.innerHTML = '<span></span><input type="color">';
  row.querySelector('span').textContent = label;
  const input = row.querySelector('input');
  input.value = dest[k];
  input.addEventListener('input', () => { dest[k] = input.value; changed(); });
  return row;
}

// The About section's controls. Each change edits the About block, saves it here
// and shows it on the open Reveal at once.
function aboutSection() {
  const box = document.createElement('fieldset');
  box.className = 'tune-section';
  box.innerHTML = '<legend>About</legend><small>Colours and layout, live on the open About. Kept in this browser only.</small><div class="tune-presets"></div>';
  const changed = () => { saveAbout(); reveal.restyle(); };

  const pickers = {};
  for (const [k, label] of COLOURS) {
    const row = colourRow(ABOUT, k, label, changed);
    pickers[k] = row.querySelector('input');
    box.append(row);
  }
  const presets = box.querySelector('.tune-presets');
  for (const [name, ...colours] of PRESETS) {
    const b = document.createElement('button');
    b.type = 'button';
    b.textContent = name;
    b.style.setProperty('--a', colours[0]);
    b.style.setProperty('--b', colours[1]);
    b.addEventListener('click', () => {
      COLOURS.forEach(([k], i) => { ABOUT[k] = pickers[k].value = colours[i]; });
      changed();
    });
    presets.append(b);
  }

  for (const [k, label] of LAYOUTS) {
    const row = document.createElement('label');
    row.innerHTML = '<span></span><select></select>';
    row.querySelector('span').textContent = label;
    const select = row.querySelector('select');
    for (const [value, text] of LOOK_OPTIONS[k]) select.append(new Option(text, value));
    select.value = ABOUT.look[k];
    select.addEventListener('change', () => { ABOUT.look[k] = select.value; changed(); });
    box.append(row);
  }

  const tilt = document.createElement('label');
  tilt.innerHTML = '<span>Photo tilt</span><output></output><input type="range" min="0" max="3" step="0.25"><small>How much the photos (and notes) lean: 1 = normal, 0 = straight.</small>';
  const range = tilt.querySelector('input'), out = tilt.querySelector('output');
  range.setAttribute('aria-label', 'Photo tilt');
  range.value = out.textContent = ABOUT.look.tilt;
  range.addEventListener('input', () => { ABOUT.look.tilt = Number(range.value); out.textContent = range.value; changed(); });
  box.append(tilt);
  return box;
}

// ---------- The Case: colours ----------
const CASE = DESTINATIONS.case;
// Lime background (and burst), the black card, the black 3D heading
const CASE_COLOURS = [['color', 'Background'], ['shade', 'Card'], ['accent', 'Hero']];
try {
  const saved = JSON.parse(read(SAVED_CASE) || '{}');
  for (const [k] of CASE_COLOURS) if (isHex(saved[k])) CASE[k] = saved[k];
} catch {}

// The Case section: three pickers, live on the open Case, kept in this browser
function caseSection() {
  const box = document.createElement('fieldset');
  box.className = 'tune-section';
  box.innerHTML = '<legend>The Case</legend><small>Colours, live on the open Case. Kept in this browser only.</small>';
  const changed = () => {
    write(SAVED_CASE, JSON.stringify(Object.fromEntries(CASE_COLOURS.map(([k]) => [k, CASE[k]]))));
    reveal.restyle();
  };
  for (const [k, label] of CASE_COLOURS) box.append(colourRow(CASE, k, label, changed));
  return box;
}

/** Build the panel. */
export function start() {
  const css = document.createElement('link');
  css.rel = 'stylesheet';
  css.href = new URL('tuning.css', import.meta.url).href;
  document.head.append(css);

  const panel = document.createElement('details');
  panel.className = 'tune';
  panel.setAttribute('aria-label', 'Tuning');
  panel.innerHTML = `<summary>Tuning</summary><div class="tune-body"></div>
    <div class="tune-actions"><button type="button" data-act="replay">Replay</button><button type="button" data-act="save">Save</button><button type="button" data-act="reset">Reset</button></div>`;
  const body = panel.querySelector('.tune-body');
  for (const [k, label, min, max, step, desc] of SLIDERS) {
    const row = document.createElement('label');
    row.innerHTML = `<span></span><output></output><small></small><input type="range" min="${min}" max="${max}" step="${step}">`;
    row.querySelector('span').textContent = label;
    row.querySelector('small').textContent = desc;
    const input = row.querySelector('input'), out = row.querySelector('output');
    input.setAttribute('aria-label', label);
    input.value = out.textContent = TIMINGS[k];
    input.addEventListener('input', () => {
      TIMINGS[k] = Number(input.value);
      out.textContent = TIMINGS[k];
      write(SAVED, JSON.stringify(TIMINGS));
      if (k === 'solidInset') reveal.retune(); // drag, gravity and zap are read live anyway
    });
    body.append(row);
  }
  body.append(aboutSection(), caseSection());

  panel.addEventListener('click', (e) => {
    const button = e.target.closest('[data-act]');
    if (!button) return;
    const act = button.dataset.act;
    if (act === 'replay') replay();
    if (act === 'save') save(button);
    if (act === 'reset') { write(SAVED, null); write(SAVED_ABOUT, null); write(SAVED_CASE, null); location.reload(); }
  });
  document.body.append(panel);

  // T hides / shows the whole panel, and the choice is remembered
  panel.hidden = read(HIDDEN) === '1';
  document.addEventListener('keydown', (e) => {
    if (e.key.toLowerCase() !== 't' || e.ctrlKey || e.metaKey || e.altKey || e.repeat) return;
    if (e.target.closest?.('input:not([type="range"]), textarea, [contenteditable]')) return;
    if (!panel.hidden && panel.contains(document.activeElement)) document.activeElement.blur();
    panel.hidden = !panel.hidden;
    write(HIDDEN, panel.hidden ? '1' : '0');
  });
}

// Play the open Reveal (Norte, About or The Case) again from the start; at rest, open Norte (as a visitor would)
function replay() {
  if (reveal.replay()) return;
  if (reveal.getPhase() === 'rest') document.querySelector('.doors a[data-dest="norte"]')?.click();
}

// Write the values into choreography.js. They are then the defaults, so this
// browser's own copy is no longer needed (Reset now comes back to them).
async function save(button) {
  const say = (text) => {
    button.textContent = text;
    setTimeout(() => { button.textContent = 'Save'; }, 1500);
  };
  try {
    const res = await fetch(new URL('__save-tuning', document.baseURI), {
      method: 'POST',
      headers: { 'content-type': 'application/json' },
      body: JSON.stringify(TIMINGS),
    });
    if (!res.ok) throw new Error(`${res.status} ${await res.text()}`);
    write(SAVED, null);
    say('Saved ✓');
  } catch (e) {
    say('Not saved');
    alert(`Not saved: ${e.message}\nSave only works when the site runs with: node tests/serve.js`);
  }
}
