// The 3D Reveal: one full-screen Three.js (WebGL) canvas under the HTML card
// (ADR 0002). It draws the colour burst, the letters turned into flat cards,
// the Tokens and the Hero, and plays the intro and the closing reassembly.
//
// Coordinates: everything is placed in screen pixels (x right, y down). The camera
// is set up so the z = 0 plane maps 1:1 to the screen, which is what lets the
// letter cards line up exactly with the HTML title at the moment of the click.
import { timeline, CLOSE_MS } from './choreography.js';
import { createWorld } from './physics.js';

const FOV = 30; // degrees; small, so flips and tilts get a gentle perspective
const HERO_GROW_MS = 650; // the Hero's tail growing into the rising arrow (a Hero can set its own GROW_MS)
const HERO_TURN_START = 0.5; // in the letter's spot the Hero is turned half its own tilt
const LAUNCH_MS = 650; // the launch: the Hero shoots off-screen along its arrow
const DEG = Math.PI / 180;
const TUMBLE = [0.3, 0.6]; // a floating 3D Token's slow turn in depth (radians/s, slowest..fastest)
const FACE_MS = 180; // a grabbed 3D Token eases round to face the visitor (time constant)
const clamp01 = (v) => Math.max(0, Math.min(1, v));
const lerp = (a, b, t) => a + (b - a) * t;
const easeOut = (t) => 1 - (1 - t) ** 3;
const easeInOut = (t) => (t < 0.5 ? 4 * t ** 3 : 1 - (-2 * t + 2) ** 3 / 2);
const normAngle = (a) => ((((a + Math.PI) % (2 * Math.PI)) + 2 * Math.PI) % (2 * Math.PI)) - Math.PI;
const centre = (r) => ({ x: r.left + r.width / 2, y: r.top + r.height / 2 });
// A letter's place and size without its transform (pop-in, hover wiggle, idle charge)
function letterBox(span) {
  span.getAnimations({ subtree: true }).forEach((a) => { try { a.finish(); } catch { /* endless: leave it */ } });
  const c = centre(span.getBoundingClientRect());
  return { ...c, width: span.offsetWidth, height: span.offsetHeight };
}

// One flip, from the front face to the back face, `u` ms in, lasting `dur` ms:
// turn away (40%), swap faces, turn back with a little overshoot (60%).
function flipPose(u, dur) {
  const out = dur * 0.4;
  if (u <= 0) return { ry: 0, s: 1, back: false };
  if (u < out) { const p = u / out; return { ry: 90 * DEG * p * p, s: 1 - 0.15 * p, back: false }; }
  const p = clamp01((u - out) / (dur - out));
  if (p < 0.7) { const q = p / 0.7; return { ry: -90 * DEG * (1 - easeOut(q)), s: 0.6 + 0.58 * q, back: true }; }
  return { ry: 0, s: 1.18 - 0.18 * ((p - 0.7) / 0.3), back: true };
}

// A small photo studio, built in code (no image file) and turned into a reflection
// map once: a dark room with a big softbox up left in front, a tall strip light on
// the right, a thin one above, and a warm glow from the floor in the burst colour.
// Returns the render target holding it (its .texture goes on scene.environment).
export function buildStudio(THREE, renderer, color) {
  const env = new THREE.Scene();
  const things = [];
  const add = (geometry, material) => { const m = new THREE.Mesh(geometry, material); things.push(m); env.add(m); return m; };
  add(new THREE.SphereGeometry(30, 24, 12), new THREE.MeshBasicMaterial({ color: 0x16110b, side: THREE.BackSide }));
  const panel = (w, h, [x, y, z], brightness, tint = 0xffffff) => {
    const m = add(new THREE.PlaneGeometry(w, h), new THREE.MeshBasicMaterial({ color: new THREE.Color(tint).multiplyScalar(brightness) }));
    m.position.set(x, y, z);
    m.lookAt(0, 0, 0); // facing the object
  };
  // Well off to the sides: flat faces mostly mirror the dark room (deep yellow),
  // rounded edges catch the lights, and a glint crosses the faces as it turns
  panel(10, 7, [-15, 12, 3], 7); // key softbox
  panel(3, 18, [17, 0, 1], 4.5); // strip light, right
  panel(18, 2.5, [0, 17, -2], 3); // thin light above
  panel(30, 8, [0, -16, 6], 0.9, color); // warm floor bounce
  const pmrem = new THREE.PMREMGenerator(renderer);
  const target = pmrem.fromScene(env, 0.015);
  pmrem.dispose();
  things.forEach((m) => { m.geometry.dispose(); m.material.dispose(); });
  return target;
}

/**
 * Build the scene and start the intro.
 *   libs: { THREE, Matter }
 *   letters: the title's letter spans, in order; heroIndex: the Portal letter
 *   tokens: [{ name, src, model }] for the other letters, in title order; model:
 *     a 3D Token's module ({ createToken }, see tokens/norte/compass.js), else null
 *   hero: the Hero's module ({ createHero, letterBounds, BOX, TILT, ARROW_DIR },
 *     see heroes/norte-3d.js); its objects are built in a square box BOX.size wide.
 *     Optional: SWAY (sways gently instead of spinning), SOLID (a hitbox once
 *     landed), GROW_MS, LANDING; see heroes/case-heading.js, heroes/about-book.js
 *   heroColor: its colour; heroSpins: false keeps it still once landed (or swaying)
 *   stage: the Reveal's HTML layer (over the canvas): Tokens are grabbed on it,
 *     its Hero slot (or a book's spread slot) is where the Hero lands (and then
 *     spins), and its word, card (or spread) and lever become solid once it has
 *   atEnd: skip the intro (direct #norte links, Back from the Destination)
 *   onFirstFrame: called once the scene covers the title (time to hide it)
 *   onHandoff(open): a book Hero (About) lies open and flat (true): the HTML spread
 *     shows in its place and the 3D book hides; false: closing, the 3D book is back (ADR 0003)
 *   onGrab(i) / onRelease(i): Token i (index in `tokens`) was grabbed / let go, heard
 *     during the press itself (so a song may start)
 *   isPlaying(i): is Token i's song playing? 3D Tokens hear it as aim.playing
 * Returns { canvas, launchMs, finish(), launch(), land(), close() -> Promise, destroy() },
 * or null without WebGL.
 *
 * Resizing the window (or rotating a phone) re-lays everything out to the new
 * screen. While the tab is hidden the scene and its physics are paused.
 */
export function createScene(libs, { color, letters, heroIndex, tokens: tokenList, hero: heroModule, heroColor, heroSpins = true, stage, P, mode, atEnd, onFirstFrame, onHandoff, onGrab, onRelease, isPlaying = () => false }) {
  const { THREE, Matter } = libs;
  const { createHero, letterBounds, BOX: HERO_BOX, TILT: HERO_TILT, ARROW_DIR } = heroModule;
  // How it lands (a book: spins in, ends facing the visitor), else it lands turned
  const landing = heroModule.LANDING ?? null;
  // Where the Hero lands: the Hero slot, or a book's spread slot (About). A book
  // hands off to the HTML spread once open (ADR 0003).
  const spreadSlot = stage.querySelector('.reveal-spread');
  const heroSlot = spreadSlot ?? stage.querySelector('.reveal-hero');
  let W = innerWidth, H = innerHeight;
  const S = Math.max(54, Math.min(112, Math.min(W, H) * 0.14)); // Token size, px
  const tl = timeline(P, tokenList.length);

  // No WebGL 2 (old device, turned off): no scene, the simple Reveal is used.
  // Asked first, so Three.js doesn't log an error trying.
  const probe = document.createElement('canvas').getContext('webgl2');
  if (!probe) return null;
  probe.getExtension('WEBGL_lose_context')?.loseContext(); // browsers allow only a few at once
  // Phones (touch screens): fewer pixels and no edge smoothing. Their dense
  // screens hide the difference, and each frame costs far less to draw.
  const phone = matchMedia('(pointer: coarse)').matches;
  const renderer = new THREE.WebGLRenderer({ antialias: !phone, alpha: true });
  renderer.setPixelRatio(Math.min(devicePixelRatio, phone ? 1.5 : 2));
  renderer.setSize(W, H);
  renderer.setClearColor(0x000000, 0);
  const canvas = renderer.domElement;
  canvas.className = 'reveal-canvas';
  canvas.setAttribute('aria-hidden', 'true');

  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(FOV, W / H, 1, 10000);
  // Distance for a 1:1 z = 0 plane. Near and far hug the scene (everything is close
  // to z = 0), so the depth test is sharp: no flicker where two surfaces nearly touch.
  function placeCamera() {
    const z = H / 2 / Math.tan((FOV / 2) * DEG);
    camera.position.z = z;
    camera.near = z * 0.25;
    camera.far = z * 4;
    camera.aspect = W / H;
    camera.updateProjectionMatrix();
  }
  placeCamera();

  let textures = [];
  const keep = (tex) => { tex.colorSpace = THREE.SRGBColorSpace; textures.push(tex); return tex; };
  const drop = (tex) => { tex.dispose(); textures = textures.filter((t) => t !== tex); };
  const quad = new THREE.PlaneGeometry(1, 1);
  const material = (map) => new THREE.MeshBasicMaterial({ map, transparent: true, depthTest: false, depthWrite: false });
  function card(order) {
    const mesh = new THREE.Mesh(quad, material(null));
    mesh.rotation.order = 'ZYX'; // spin in the screen plane, flip around the card's own upright axis
    mesh.renderOrder = order;
    scene.add(mesh);
    return mesh;
  }
  // Put a card at screen point (x, y), size w x h, spun by rz (clockwise) and flipped by ry
  function place(mesh, x, y, w, h, rz = 0, ry = 0) {
    mesh.position.set(x - W / 2, H / 2 - y, 0);
    mesh.scale.set(Math.max(w, 0.01), Math.max(h, 0.01), 1);
    mesh.rotation.set(0, ry, -rz);
  }
  // An invisible mesh that wipes the depth buffer just before it is drawn (at
  // renderOrder `order`): what comes after it can't cut into what came before.
  // Each 3D Token and the Hero get one, so solid objects never poke through each other.
  const depthClear = (order, transparent) => {
    const m = new THREE.Mesh(quad, new THREE.MeshBasicMaterial({ colorWrite: false, depthWrite: false, depthTest: false, transparent }));
    m.renderOrder = order;
    m.frustumCulled = false;
    m.onBeforeRender = (r) => r.clearDepth();
    return m;
  };

  // ---------- Textures ----------
  // A letter drawn in the homepage font and colour, the same size as the HTML letter.
  function letterTexture(span) {
    const r = letterBox(span), cs = getComputedStyle(span);
    const fs = parseFloat(cs.fontSize), pad = Math.ceil(fs * 0.25); // room for overhanging glyphs
    const w = r.width + 2 * pad, h = r.height + 2 * pad, dpr = renderer.getPixelRatio();
    const c = document.createElement('canvas');
    c.width = Math.ceil(w * dpr); c.height = Math.ceil(h * dpr);
    const ctx = c.getContext('2d');
    ctx.scale(dpr, dpr);
    ctx.font = `${cs.fontStyle} ${cs.fontWeight} ${fs}px ${cs.fontFamily}`;
    ctx.fillStyle = cs.color;
    ctx.textBaseline = 'alphabetic';
    const m = ctx.measureText(span.textContent);
    // The letter's box is one line high; its text is centred in it the way CSS does
    const baseline = pad + (r.height + m.fontBoundingBoxAscent - m.fontBoundingBoxDescent) / 2;
    ctx.fillText(span.textContent, pad, baseline);
    // Where the ink is, inside this canvas (css px)
    const ink = { left: pad - m.actualBoundingBoxLeft, right: pad + m.actualBoundingBoxRight, top: baseline - m.actualBoundingBoxAscent, bottom: baseline + m.actualBoundingBoxDescent };
    return { tex: keep(new THREE.CanvasTexture(c)), canvas: c, ink, color: cs.color, w, h, x: r.x, y: r.y };
  }
  // An SVG file drawn into a texture; until it has loaded the card shows nothing
  function imageTexture(src, px) {
    const c = document.createElement('canvas');
    c.width = c.height = px;
    const tex = keep(new THREE.CanvasTexture(c));
    const img = new Image();
    img.onload = () => { c.getContext('2d').drawImage(img, 0, 0, px, px); tex.needsUpdate = true; };
    img.src = src;
    return tex;
  }

  // ---------- Burst ----------
  const burst = new THREE.Mesh(new THREE.CircleGeometry(1, 96), new THREE.MeshBasicMaterial({ color: new THREE.Color(color), depthTest: false, depthWrite: false }));
  burst.renderOrder = 0;
  scene.add(burst);
  const heroSpan = letters[heroIndex];
  let origin = letterBox(heroSpan);
  // Big enough to cover the screen's farthest corner from the burst's origin
  const burstRadius = () => Math.hypot(Math.max(origin.x, W - origin.x), Math.max(origin.y, H - origin.y)) * 1.05;
  let R = burstRadius();
  const setBurst = (r) => { burst.position.set(origin.x - W / 2, H / 2 - origin.y, 0); burst.scale.set(Math.max(r, 0.01), Math.max(r, 0.01), 1); };

  // ---------- Tokens: one per other letter ----------
  const others = letters.filter((_, i) => i !== heroIndex);
  // Each Token is drawn in its own slot after the burst and before the Hero, so
  // stickers and 3D Tokens stack the same way
  const tokenOrder = (i) => 1 + (i + 1) * 0.01;
  // A 3D Token: its object in a box 1 unit wide, inside a group that tumbles it in
  // depth, inside one that places, sizes, spins and flips it like a card
  function token3d(model, i) {
    const outer = new THREE.Group(), tumble = new THREE.Group();
    outer.rotation.order = 'ZYX';
    // Drawn in the Token's own slot, like the stickers (three.js draws solid things
    // before see-through ones, so its materials count as see-through, fully opaque)
    const order = tokenOrder(i);
    model.object.traverse((o) => {
      if (!o.isMesh) return;
      o.renderOrder = order;
      [o.material].flat().forEach((m) => { m.transparent = true; m.depthWrite = true; m.depthTest = true; });
    });
    tumble.add(model.object);
    outer.add(tumble, depthClear(order - 0.004, true));
    outer.visible = false;
    scene.add(outer);
    const speed = () => (Math.random() < 0.5 ? -1 : 1) * lerp(TUMBLE[0], TUMBLE[1], Math.random());
    return { model, outer, tumble, turn: { x: 0, y: 0 }, speed: { x: speed(), y: speed() } };
  }
  const tokens = others.map((span, i) => {
    const letter = letterTexture(span);
    const model = tokenList[i].model?.createToken(THREE) ?? null;
    const k0 = (span.offsetHeight * 0.8) / S; // in place, a Token is about letter size
    // Drawn as big as it is ever shown (Token size or letter size, in screen pixels), so it
    // stays crisp; a little extra room for the flip's pop, within sensible texture limits
    const shownPx = S * Math.max(1, k0) * renderer.getPixelRatio();
    const stickerPx = Math.min(1024, Math.max(128, Math.ceil(shownPx * 1.25)));
    return {
      span, mesh: card(tokenOrder(i)), letter, sticker: model ? null : imageTexture(tokenList[i].src, stickerPx), k0,
      solid: model && token3d(model, i),
      home: { x: letter.x, y: letter.y }, rank: 0, body: null, k: k0,
      pose: { x: letter.x, y: letter.y, rz: 0, ry: 0, s: 1, back: false },
    };
  });
  // Chain order: nearest to the Portal letter first
  [...tokens].sort((a, b) => Math.hypot(a.home.x - origin.x, a.home.y - origin.y) - Math.hypot(b.home.x - origin.x, b.home.y - origin.y))
    .forEach((t, rank) => { t.rank = rank; });
  const blastCentre = () => centre(heroSpan.closest('.title').getBoundingClientRect());
  let blastFrom = blastCentre(); // the middle of the whole name, so they scatter every way

  function drawToken(t) {
    const p = t.pose;
    if (t.solid) { // a 3D Token: its letter card until the flip turns it round
      const { outer, tumble, turn } = t.solid;
      outer.visible = p.back;
      t.mesh.visible = !p.back;
      if (p.back) {
        outer.position.set(p.x - W / 2, H / 2 - p.y, 0);
        outer.scale.setScalar(Math.max(S * t.k * p.s, 0.01));
        outer.rotation.set(0, p.ry, -p.rz);
        tumble.rotation.set(turn.x, turn.y, 0);
        return;
      }
    }
    t.mesh.material.map = p.back ? t.sticker : t.letter.tex;
    if (p.back) place(t.mesh, p.x, p.y, S * t.k * p.s, S * t.k * p.s, p.rz, p.ry);
    else place(t.mesh, p.x, p.y, t.letter.w * p.s, t.letter.h * p.s, p.rz, p.ry);
  }

  // Floating 3D Tokens tumble slowly in depth; a grabbed one eases round to face
  // the visitor (and tumbles on from there once let go). Before the explosion they
  // face the front, like the letters they came from.
  function tumbleFrame(dt) {
    const held = world.held(), face = Math.exp(-dt / FACE_MS);
    for (const tk of tokens) {
      if (!tk.solid || !tk.body) continue;
      const { turn, speed } = tk.solid;
      if (tk.body === held) { turn.x = normAngle(turn.x) * face; turn.y = normAngle(turn.y) * face; }
      else { turn.x += speed.x * (dt / 1000); turn.y += speed.y * (dt / 1000); }
    }
  }
  // Each shown 3D Token hears where the lever's ball is (the compass points at it)
  let ball = null;
  function aimFrame(dt) {
    ball ??= stage.querySelector('.lever-ball');
    const r = ball?.getBoundingClientRect();
    const at = r?.width ? { x: r.left + r.width / 2, y: r.top + r.height / 2 } : null;
    tokens.forEach((tk, i) => {
      if (!tk.solid?.model.update || !tk.pose.back) return;
      const p = tk.pose;
      tk.solid.model.update(dt, { target: at && Math.atan2(at.y - p.y, at.x - p.x), turn: p.rz, playing: isPlaying(i) });
    });
  }

  // ---------- Hero: the clicked letter becomes a solid 3D object ----------
  // The letter flips (like the other letters) and the 3D Hero turns in on its back
  // side. In the letter's spot it is sized so the Hero's N matches the letter;
  // while it flies to its spot it turns a little more, so its depth shows.
  // Light: a key light from the top left, a warm fill that picks up the burst's
  // colour from below, and a small photo studio (dark room, bright softboxes) that
  // glossy surfaces reflect: the sharp highlights on the Hero's clear coat.
  const key = new THREE.DirectionalLight(0xffffff, 2.4);
  key.position.set(-0.8, 1, 1.4);
  const fill = new THREE.HemisphereLight(0xffffff, new THREE.Color(color), 1.1);
  scene.add(key, fill);
  const studio = buildStudio(THREE, renderer, color);
  scene.environment = studio.texture;
  let heroLetter = letterTexture(heroSpan);
  const hero3d = createHero(THREE, { color: heroColor });
  // In the letter's spot, the Hero's N (or the closed book) covers the letter's ink:
  // same height, same left edge
  const heroStartFor = (l) => {
    const fit = (hero3d.letterBounds ?? letterBounds)();
    const top = l.y - l.h / 2 + l.ink.top, bottom = l.y - l.h / 2 + l.ink.bottom, left = l.x - l.w / 2 + l.ink.left;
    const k = (bottom - top) / (fit.bottom - fit.top), size = HERO_BOX.size * k;
    return { x: left + (HERO_BOX.cx - fit.left) * k, y: top + (HERO_BOX.cy - fit.top) * k, size, rz: 0 };
  };
  // Where it lands: the middle of its slot (as laid out, without the spread's float).
  // A book is shaped like its slot, so open it fills it exactly.
  const heroEndNow = () => {
    const b = spreadSlot ? spreadBox() : layoutBox(heroSlot);
    // (A book also gets how it opens and the HTML spread's look; a wide Hero, The
    // Case's heading, only its slot's size.)
    const book = spreadSlot ? { upward: notepad(), look: bookLook() } : {};
    const size = hero3d.fit ? hero3d.fit({ width: b.w, height: b.h, ...book, dpr: renderer.getPixelRatio() }) : Math.min(b.w, b.h);
    return { x: b.x + b.w / 2, y: b.y + b.h / 2, size, rz: 0 };
  };
  // The spread exactly (to the fraction of a pixel, without its float), snapped to
  // whole device pixels the way Chrome draws its edges
  function spreadBox() {
    const r = spreadSlot.getBoundingClientRect();
    const [tx = 0, ty = 0] = (getComputedStyle(spreadSlot).translate.match(/-?[\d.]+/g) ?? []).map(Number);
    const snap = (v) => Math.round(v * devicePixelRatio) / devicePixelRatio;
    const x = snap(r.left - tx), y = snap(r.top - ty);
    return { x, y, w: snap(r.right - tx) - x, h: snap(r.bottom - ty) - y };
  }
  // Phones: the spread's two pages are stacked (a notepad), so the book opens upward
  const notepad = () => {
    const [a, b] = heroSlot.querySelectorAll('.spread.is-current .book-page');
    return !!b && b.offsetTop > a.offsetTop;
  };
  // The HTML spread's look, so the open 3D pages match it exactly
  function bookLook() {
    const cs = getComputedStyle(heroSlot), fold = getComputedStyle(heroSlot.querySelector('.spreads'), '::after');
    const side = notepad() ? 'Top' : 'Left'; // the fold's line, or the spine's
    const [shadowColor, sx, sy] = cs.boxShadow.match(/^(rgba?\([^)]*\)|#\w+)\s+(-?[\d.]+)px\s+(-?[\d.]+)px/)?.slice(1) ?? ['#1d1a10', 0, 0];
    return {
      paper: cs.backgroundColor, border: parseFloat(cs.borderTopWidth), borderColor: cs.borderTopColor,
      radius: parseFloat(cs.borderTopLeftRadius), font: cs.fontFamily,
      shadow: { color: shadowColor, x: +sx, y: +sy },
      fold: { width: parseFloat(fold[`border${side}Width`]), style: fold[`border${side}Style`], color: fold[`border${side}Color`] },
    };
  }
  // (End first: fit() can change the Hero's layout, and with it where its T sits)
  let heroEnd = heroEndNow(), heroStart = heroStartFor(heroLetter);
  // spin: its turn around its upright axis once it has landed (radians, keeps growing)
  const hero = { pose: { ...heroStart, ry: 0, s: 1, back: false, turn: HERO_TURN_START }, grow: 0, spin: 0 };
  const heroObj = hero3d.object, heroTilt = new THREE.Group();
  heroObj.rotation.set(0, HERO_TILT.y, 0, 'YXZ'); // posed every frame (poseHero)
  heroTilt.add(heroObj);
  heroTilt.rotation.order = 'ZYX'; // like the cards: spin in the screen plane, flip on its upright axis
  scene.add(heroTilt, depthClear(1.99, true)); // the Hero (order 2) is drawn after every Token, never cut by them
  const heroLetterMesh = card(2);
  heroLetterMesh.material.map = heroLetter.tex;

  // The spin: once the intro is over (plus P.spinDelay) the Hero turns round and
  // round its upright axis at P.spinSpeed, easing in. The lights stay put, so its
  // shading and highlights change as it turns.
  let spinFrom = null; // intro time (ms) the spin starts at; null: not yet
  const SPIN_EASE_MS = 1200;
  // A Hero that doesn't spin can sway gently instead (its SWAY: { amp, period }),
  // like The Case's heading; a book stays facing the visitor.
  const sway = heroSpins ? null : heroModule.SWAY;
  function spinFrame(t, dt) {
    if (!heroSpins && !sway) return;
    if (spinFrom === null && t >= tl.spinAt) spinFrom = t;
    if (spinFrom === null || t < spinFrom || launchAt) return;
    const ease = easeInOut(clamp01((t - spinFrom) / SPIN_EASE_MS));
    if (sway) hero.spin = sway.amp * Math.sin((2 * Math.PI * (t - spinFrom)) / sway.period) * ease;
    else hero.spin += P.spinSpeed * DEG * (dt / 1000) * ease;
  }
  // The Hero's spin as drawn: launching, it turns back to face front first
  function spinNow(now) {
    if (!launchAt) return hero.spin;
    return normAngle(hero.spin) * (1 - easeOut(clamp01((now - launchAt) / (LAUNCH_MS * 0.3))));
  }

  // The launch (the lever fired): a little pull back, then off-screen along the arrow
  let launchAt = 0, launchDir = ARROW_DIR;
  function launchOffset(now) {
    if (!launchAt) return { dx: 0, dy: 0, s: 1 };
    const u = clamp01((now - launchAt) / LAUNCH_MS);
    const back = u < 0.25 ? Math.sin((u / 0.25) * Math.PI / 2) : 1 - clamp01((u - 0.25) / 0.15);
    const go = u < 0.25 ? 0 : ((u - 0.25) / 0.75) ** 2.2;
    const far = Math.hypot(W, H) * 1.3, d = -0.12 * heroEnd.size * back + far * go;
    return { dx: launchDir.x * d, dy: launchDir.y * d, s: 1 - 0.06 * back + 0.25 * go };
  }
  // Which way the arrow points on screen once it faces front (turned in 3D)
  function arrowOnScreen() {
    const p = hero.pose;
    poseHero(p.x, p.y, p.size * p.s, p.rz, p.ry, p.turn, 0);
    heroTilt.updateMatrixWorld(true);
    camera.updateMatrixWorld();
    const toScreen = (x, y) => { const p = new THREE.Vector3(x, y, 0).applyMatrix4(heroObj.matrixWorld).project(camera); return { x: p.x * W, y: -p.y * H }; };
    const a = toScreen(0, 0), b = toScreen(ARROW_DIR.x * 100, -ARROW_DIR.y * 100); // group units: y up
    const l = Math.hypot(b.x - a.x, b.y - a.y);
    return l > 0 ? { x: (b.x - a.x) / l, y: (b.y - a.y) / l } : ARROW_DIR;
  }
  // Pose the Hero group for screen point (x, y), box size `size`, tilt rz in the
  // screen plane, flip ry, `turn` (0..1) of its own 3D turn, and its spin
  function poseHero(x, y, size, rz, ry, turn, spin) {
    heroTilt.position.set(x - W / 2, H / 2 - y, 0);
    heroTilt.scale.setScalar(Math.max(size, 0.01) / HERO_BOX.size);
    heroTilt.rotation.set(0, ry, -rz);
    heroObj.rotation.x = P.heroTilt * DEG * turn; // leaning back (tuning value, read live)
    heroObj.rotation.y = HERO_TILT.y * turn + spin; // around the upright axis (outermost)
  }
  // The handoff (ADR 0003): a book lying open and flat hides, and the HTML spread
  // shows in exactly its place; closing, it comes back
  let handed = false;
  function setHanded(on) {
    if (on === handed) return;
    handed = on;
    onHandoff?.(on);
  }
  function showHero(now) {
    const p = hero.pose;
    heroTilt.visible = p.back && !handed;
    heroLetterMesh.visible = !p.back;
    if (p.back) {
      hero3d.setGrow(hero.grow);
      const l = launchOffset(now);
      poseHero(p.x + l.dx, p.y + l.dy, p.size * p.s * l.s, p.rz, p.ry, p.turn, spinNow(now));
    } else place(heroLetterMesh, heroLetter.x, heroLetter.y, heroLetter.w * p.s, heroLetter.h * p.s, 0, p.ry);
  }

  // ---------- Physics ----------
  const tokenOf = (body) => tokens.findIndex((tk) => tk.body === body);
  const world = createWorld(Matter, P, {
    mode, element: stage,
    onGrab: (body) => onGrab?.(tokenOf(body)),
    onRelease: (body) => onRelease?.(tokenOf(body)),
  });
  let exploded = false, solid = false;
  // Where an element of the stage sits, without its transform (the card still
  // slides in when it becomes solid). The stage is fixed at the top left.
  function layoutBox(el) {
    let x = 0, y = 0;
    for (let n = el; n && n !== stage; n = n.offsetParent) { x += n.offsetLeft; y += n.offsetTop; }
    return { x, y, w: el.offsetWidth, h: el.offsetHeight };
  }
  // Once the Hero has landed, the word, the lever and the card are solid, each
  // with a hitbox shaped like what you see. (A spinning Hero has none: Tokens
  // drift behind it, where they can still be grabbed.)
  //   hero   a SOLID Hero (The Case's heading): one box round the landed
  //          heading, shrunk by the hitbox tightness like the card
  //   word   one box per letter
  //   lever  its box, stick and round ball (as it stands upright), and its label
  //   card   its rounded box, shrunk by the hitbox tightness (P.solidInset): the
  //          only one Tokens tuck a little behind
  const radiusOf = (el) => parseFloat(getComputedStyle(el).borderTopLeftRadius) || 0;
  function makeSolid() {
    solid = true;
    const shapes = [];
    const letters = [...stage.querySelectorAll('.reveal-word .w')].map(layoutBox);
    if (innerWidth <= 760 && letters.length) {
      // Phones: Tokens are big next to the word, so it gets one box round the whole
      // word with a margin: no Token ever drifts over its letters
      const pad = S * 0.2;
      const x = Math.min(...letters.map((b) => b.x)) - pad, y = Math.min(...letters.map((b) => b.y)) - pad;
      const r = Math.max(...letters.map((b) => b.x + b.w)) + pad, btm = Math.max(...letters.map((b) => b.y + b.h)) + pad;
      shapes.push({ x, y, w: r - x, h: btm - y, radius: pad });
    } else shapes.push(...letters);
    const part = (sel) => stage.querySelector(sel);
    const inset = P.solidInset;
    if (heroModule.SOLID) {
      const b = hero3d.bounds(), k = heroEnd.size / HERO_BOX.size;
      const x = heroEnd.x + (b.left - HERO_BOX.cx) * k, y = heroEnd.y + (b.top - HERO_BOX.cy) * k;
      const w = (b.right - b.left) * k, h = (b.bottom - b.top) * k;
      const i = Math.min(inset, h * 0.12); // a small heading (phones) is never shrunk to a sliver
      shapes.push({ x: x + i, y: y + i, w: w - 2 * i, h: h - 2 * i });
    }
    if (part('.lever')) {
      // The box reaches down into the card's hitbox, so no Token wedges between them
      const box = part('.lever-box');
      const b = layoutBox(box);
      shapes.push({ ...b, h: b.h + Math.max(0, inset), radius: radiusOf(box) }, layoutBox(part('.lever-stick')), layoutBox(part('.lever-label')));
      const ball = layoutBox(part('.lever-ball'));
      shapes.push({ cx: ball.x + ball.w / 2, cy: ball.y + ball.h / 2, r: ball.w / 2 });
    }
    if (part('.ribbon')) shapes.push(layoutBox(part('.ribbon'))); // the ribbon stays reachable
    if (part('.book-nav')) shapes.push(layoutBox(part('.book-nav'))); // so do the page-turn controls
    const card = part('.reveal-card') ?? part('.reveal-spread'), c = layoutBox(card);
    shapes.push({ x: c.x + inset, y: c.y + inset, w: c.w - 2 * inset, h: c.h - 2 * inset, radius: radiusOf(card) - inset });
    world.setSolids(shapes);
  }
  function explode() {
    exploded = true;
    for (const t of tokens) {
      t.pose = { ...t.pose, ry: 0, s: 1, back: true };
      t.body = world.blast(t.home.x, t.home.y, S, blastFrom);
    }
  }

  // ---------- Intro ----------
  function introFrame(t, dt) {
    setBurst(R * easeInOut(clamp01(t / P.burst)));
    // The clicked letter flips into the Hero in place, right away
    Object.assign(hero.pose, flipPose(t, P.morphDur));
    // Then flies to its spot, with a little overshoot and tilt
    const u = clamp01((t - tl.heroAt) / P.heroFly);
    const p = easeOut(clamp01(u / 0.6));
    const big = u < 0.6 ? lerp(1, 1.08, p) : lerp(1.08, 1, (u - 0.6) / 0.4);
    const tilt = u < 0.6 ? lerp(0, -6, p) : lerp(-6, 0, (u - 0.6) / 0.4);
    Object.assign(hero.pose, {
      x: lerp(heroStart.x, heroEnd.x, p), y: lerp(heroStart.y, heroEnd.y, p),
      size: lerp(heroStart.size, heroEnd.size * big, p), rz: tilt * DEG,
      turn: lerp(HERO_TURN_START, landing?.faceFront ? 0 : 1, p),
    });
    // A book spins in (whole turns round its upright axis) on its way
    if (landing?.spinIn) hero.spin = 2 * Math.PI * landing.spinIn * p;
    // On landing, its tail grows up into the rising arrow (a book opens)
    hero.grow = easeInOut(clamp01((t - (tl.arriveAt - 150)) / (heroModule.GROW_MS ?? HERO_GROW_MS)));
    if (spreadSlot) setHanded(hero.grow >= 1);

    if (!exploded && t >= tl.explodeAt) explode();
    if (!solid && t >= tl.arriveAt) makeSolid();
    spinFrame(t, dt);
    const shrink = 1 - Math.exp(-dt / (P.shrink / 3));
    for (const tk of tokens) {
      if (tk.body) {
        tk.k = Math.abs(tk.k - 1) > 0.001 ? tk.k + (1 - tk.k) * shrink : 1; // to Token size (on phones letters can be smaller)
        Object.assign(tk.pose, { x: tk.body.position.x, y: tk.body.position.y, rz: tk.body.angle });
      } else {
        tk.pose = { ...tk.pose, ...flipPose(t - (P.morphStart + tk.rank * P.stagger), P.morphDur) };
      }
    }
  }

  // ---------- Closing: everything goes home and flips back into letters ----------
  let closeFrom = null;
  function closeFrame(t) {
    setBurst(R * (1 - easeInOut(clamp01((t - 350) / 650))));
    tokens.forEach((tk, i) => {
      const from = closeFrom.tokens[i];
      const m = easeInOut(clamp01((t - i * 30) / 700));
      tk.k = lerp(from.k, tk.k0, m);
      if (tk.solid) { tk.solid.turn.x = lerp(from.turn.x, 0, m); tk.solid.turn.y = lerp(from.turn.y, 0, m); } // back to facing front
      const pose = { x: lerp(from.x, tk.home.x, m), y: lerp(from.y, tk.home.y, m), rz: lerp(from.rz, 0, m), s: 1 };
      if (from.back) { // flip back into the letter on the way
        const u = t - (320 + i * 30);
        if (u < 160) Object.assign(pose, { ry: 90 * DEG * clamp01(u / 160), back: true });
        else Object.assign(pose, { ry: -90 * DEG * (1 - easeOut(clamp01((u - 160) / 220))), back: false });
      } else Object.assign(pose, { ry: lerp(from.ry, 0, m), back: false });
      tk.pose = pose;
    });
    // The Hero: the tail shrinks back, it flies home, then flips back into the N
    const h = closeFrom.hero, m = easeInOut(clamp01((t - 300) / 600));
    hero.grow = h.grow * (1 - easeInOut(clamp01(t / 300)));
    hero.spin = landing?.spinIn
      ? lerp(h.spin, 0, m) - 2 * Math.PI * landing.spinIn * m // a book spins back home: its entrance backwards
      : h.spin * (1 - easeInOut(clamp01(t / 500))); // unwinds to face front
    hero.pose = { x: lerp(h.x, heroStart.x, m), y: lerp(h.y, heroStart.y, m), size: lerp(h.size, heroStart.size, m), rz: lerp(h.rz, 0, m), s: 1, turn: lerp(h.turn, HERO_TURN_START, m) };
    if (h.back) {
      const u = t - 900;
      if (u < 100) Object.assign(hero.pose, { ry: 90 * DEG * clamp01(u / 100), back: true });
      else Object.assign(hero.pose, { ry: -90 * DEG * (1 - clamp01((u - 100) / 120)), back: false });
    } else Object.assign(hero.pose, { ry: lerp(h.ry, 0, m), back: false });
  }

  // ---------- Resize / rotation: re-lay everything out to the new screen ----------
  // (Tokens keep their size; the walls move and any Token left off-screen comes back.)
  function relayout() {
    W = innerWidth; H = innerHeight;
    renderer.setSize(W, H);
    placeCamera();
    world.resize(W, H);
    // The (hidden) HTML title has re-laid out too: the letters' homes move with it
    origin = letterBox(heroSpan);
    R = burstRadius();
    blastFrom = blastCentre();
    for (const tk of tokens) {
      drop(tk.letter.tex);
      tk.letter = letterTexture(tk.span);
      tk.k0 = (tk.span.offsetHeight * 0.8) / S;
      tk.home = { x: tk.letter.x, y: tk.letter.y };
      if (!tk.body && !closing) { tk.pose.x = tk.home.x; tk.pose.y = tk.home.y; if (!exploded) tk.k = tk.k0; }
    }
    drop(heroLetter.tex);
    heroLetter = letterTexture(heroSpan);
    heroLetterMesh.material.map = heroLetter.tex;
    heroEnd = heroEndNow(); // (refits a book to its slot first)
    heroStart = heroStartFor(heroLetter);
    if (solid && !closing) makeSolid();
  }
  let resized = false;
  const onResize = () => { resized = true; };
  addEventListener('resize', onResize);

  // ---------- Frame loop ----------
  let t0 = performance.now() - (atEnd ? tl.openAt : 0);
  let last = 0, raf = 0, first = true, closing = null, closeStart = 0, done = false;
  // A hidden tab: stop drawing and stepping the physics; carry on when it comes back
  const onVisibility = () => {
    cancelAnimationFrame(raf);
    if (!document.hidden && !done) { last = 0; raf = requestAnimationFrame(frame); }
  };
  document.addEventListener('visibilitychange', onVisibility);
  function frame(now) {
    raf = requestAnimationFrame(frame);
    if (resized) { resized = false; relayout(); }
    const dt = last ? now - last : 16;
    last = now;
    if (closing) {
      const t = now - closeStart;
      closeFrame(t);
      if (t >= CLOSE_MS) { closing.resolve(); closing = null; done = true; cancelAnimationFrame(raf); }
    } else {
      introFrame(now - t0, dt);
      world.update(dt);
      tumbleFrame(dt);
    }
    aimFrame(dt);
    tokens.forEach(drawToken);
    showHero(now);
    renderer.render(scene, camera);
    if (first) { first = false; onFirstFrame?.(); }
  }
  raf = requestAnimationFrame(frame);

  return {
    canvas,
    launchMs: LAUNCH_MS,
    /** Skip to the end of the intro (the Tokens still blast out from their letters). */
    finish() {
      t0 = Math.min(t0, performance.now() - tl.openAt);
    },
    /** A tuning value changed: rebuild the hitboxes (drag and gravity are read live by the physics). */
    retune() {
      if (solid && !closing) makeSolid();
    },
    /**
     * Tuning only: new colours (the burst's and the Hero's) or a new book layout.
     * Recolours the burst, the warm fill and the Hero, and refits the book and the
     * hitboxes to the HTML as it is now. (The studio's reflections keep the old tint.)
     */
    restyle({ color: c, heroColor: hc }) {
      burst.material.color.set(c);
      fill.groundColor.set(c);
      hero3d.setColor?.(hc);
      resized = true;
    },
    /** The Enter control fired: the Hero shoots off-screen along its arrow (LAUNCH_MS). */
    launch() {
      if (launchAt || closing) return;
      launchDir = arrowOnScreen();
      launchAt = performance.now();
    },
    /** Back from the Destination: the Hero is in its spot again, facing front; it spins again after the spin delay. */
    land() {
      launchAt = 0;
      hero.spin = 0;
      spinFrom = performance.now() - t0 + P.spinDelay;
    },
    /** Play the reassembly. Resolves when the title is whole again. */
    close() {
      if (closing) return closing.promise;
      // Closed mid-launch: the Hero comes home from where it is, not from its spot
      const p = hero.pose, l = launchOffset(performance.now());
      launchAt = 0;
      // A book handed off: it reappears open exactly where the HTML spread is now
      // (mid-float), and the spread hides
      if (handed) {
        const r = centre(spreadSlot.getBoundingClientRect());
        l.dx += r.x - p.x; l.dy += r.y - p.y;
      }
      setHanded(false);
      closeFrom = {
        tokens: tokens.map((tk) => ({ ...tk.pose, rz: normAngle(tk.pose.rz), k: tk.k, turn: tk.solid ? { x: normAngle(tk.solid.turn.x), y: normAngle(tk.solid.turn.y) } : null })),
        hero: { ...p, x: p.x + l.dx, y: p.y + l.dy, size: p.size * l.s, grow: hero.grow, spin: normAngle(spinNow(performance.now())) },
      };
      world.destroy();
      tokens.forEach((tk) => { tk.body = null; });
      let resolve;
      const promise = new Promise((r) => { resolve = r; });
      closing = { promise, resolve };
      closeStart = performance.now();
      return promise;
    },
    destroy() {
      done = true;
      cancelAnimationFrame(raf);
      removeEventListener('resize', onResize);
      document.removeEventListener('visibilitychange', onVisibility);
      world.destroy();
      hero3d.dispose();
      tokens.forEach((tk) => tk.solid?.model.dispose());
      studio.dispose();
      textures.forEach((t) => t.dispose());
      // A mesh may have one material or a list (one per face, like the vinyl's sleeve)
      scene.traverse((o) => { o.geometry?.dispose(); [o.material ?? []].flat().forEach((m) => m.dispose()); });
      renderer.dispose();
      canvas.remove();
    },
  };
}
