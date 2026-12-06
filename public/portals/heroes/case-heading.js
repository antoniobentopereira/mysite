// The Case Hero: "The case." in heavy, solid black 3D letters of Bricolage
// Grotesque 800. The outlines come from case-glyphs.js (made once from the font
// by scripts/case-glyphs.js), so the font itself never reaches the scene.
//
// The T is the title's T: it flies from its spot, and on landing "he case." types
// in after it, letter by letter. Landed, it sways gently (SWAY), never spins.
//
// Same contract as heroes/norte-3d.js:
// createHero(THREE, { color }) returns
//   object       a Three.js group, its units a square box BOX.size wide around
//                the whole heading (x right, y up, the middle of the box at 0, 0)
//   setGrow(g)   0 = the T alone, 1 = "The case." complete (letters in order)
//   fit(slot)    how big the box is drawn to fill its slot ({ width, height } px).
//                It also picks the layout, one line or two (The / case.):
//                whichever makes the letters bigger in that slot's shape
//   letterBounds(), bounds()   as below, for the layout fit() last picked
//   dispose(), setColor(c)
// letterBounds() is the T alone, so the flight starts from the title's T (the
// exported one is the one-line T, the contract's fallback). SOLID:
// the landed heading is a hitbox (bounds() is the box round it), so Tokens bump into it.
import { LETTERS } from './case-glyphs.js';

const DEPTH = 150, BEVEL = 14; // in font units (a capital is ~660 tall)
const SIDE_LIFT = 0.1; // the sides a touch lighter than the faces, so the depth reads
const ROOM = 1.18; // a little room round the heading in its slot, for the tilt and sway
const GROW_STEP = 0.4; // each letter's pop takes this share of the whole typing
export const GROW_MS = 750; // typing "he case." in
export const TILT = { y: -0.12 }; // turned a little, its right end further away
export const SWAY = { amp: 0.07, period: 6500 }; // landed: a slow, gentle sway (radians, ms)
export const SOLID = true;
/** When it launches, it shoots straight up. */
export const ARROW_DIR = { x: 0, y: -1 };

// Each letter's outline as points, in drawing units (y down, like the screen)
const parse = (d) => [...d.matchAll(/([MLQCZ])([^MLQCZ]*)/g)].map(([, type, nums]) => ({
  type, n: nums.trim() ? nums.trim().split(/\s+/).map(Number) : [],
}));
const glyphs = LETTERS.filter((l) => l.d).map((l) => {
  const cmds = parse(l.d);
  const xs = [], ys = [];
  for (const { n } of cmds) for (let i = 0; i < n.length; i += 2) { xs.push(l.x + n[i]); ys.push(-n[i + 1]); }
  return { ...l, cmds, ink: { left: Math.min(...xs), right: Math.max(...xs), top: Math.min(...ys), bottom: Math.max(...ys) } };
});
const around = (boxes) => ({
  left: Math.min(...boxes.map((b) => b.left)), right: Math.max(...boxes.map((b) => b.right)),
  top: Math.min(...boxes.map((b) => b.top)), bottom: Math.max(...boxes.map((b) => b.bottom)),
});
const ink = around(glyphs.map((g) => g.ink)); // the one-line heading
/** The Hero's box, in drawing units: its size and its middle ({ size, cx, cy }). */
export const BOX = {
  size: Math.max(ink.right - ink.left, ink.bottom - ink.top) * 1.02,
  cx: (ink.left + ink.right) / 2, cy: (ink.top + ink.bottom) / 2,
};

// The two layouts. Each moves every letter by { dx, dy } (drawing units) from its
// place in the one-line heading, and centres the whole heading on the box's middle.
// Two lines: "case." starts under the T, LINE_GAP lower (no descenders or
// ascenders meet there, so the lines sit close, like a heavy page title).
const LINE_GAP = 760; // baseline to baseline, drawing units (a capital is ~660)
const SECOND_LINE_START = glyphs.findIndex((g) => g.char === 'c'); // the c of "case."
const moved = (b, o) => ({ left: b.left + o.dx, right: b.right + o.dx, top: b.top + o.dy, bottom: b.bottom + o.dy });
function layout(lines) {
  const raw = glyphs.map((g, i) => (lines === 2 && i >= SECOND_LINE_START
    ? { dx: glyphs[0].ink.left - glyphs[SECOND_LINE_START].ink.left, dy: LINE_GAP } : { dx: 0, dy: 0 }));
  const b = around(glyphs.map((g, i) => moved(g.ink, raw[i])));
  const shift = { dx: BOX.cx - (b.left + b.right) / 2, dy: BOX.cy - (b.top + b.bottom) / 2 };
  const offsets = raw.map((o) => ({ dx: o.dx + shift.dx, dy: o.dy + shift.dy }));
  const inks = glyphs.map((g, i) => moved(g.ink, offsets[i]));
  return { offsets, inks, ink: around(inks) };
}
const LAYOUTS = [layout(1), layout(2)];
const scaleIn = (L, { width, height }) => Math.min(width / ((L.ink.right - L.ink.left) * ROOM), height / ((L.ink.bottom - L.ink.top) * ROOM));

/** Where the T sits (one line), in drawing units (y down), to fit it over the title's T. */
export const letterBounds = () => ({ ...LAYOUTS[0].inks[0] });

const clamp01 = (v) => Math.max(0, Math.min(1, v));
const easeOutBack = (t) => 1 + 2.4 * (t - 1) ** 3 + 1.4 * (t - 1) ** 2;

export function createHero(THREE, { color }) {
  // The faces have no shine at all: even a faint one, under the scene's bright
  // lights and studio, turns black into grey. The sides keep a little.
  const face = new THREE.MeshPhysicalMaterial({ color: new THREE.Color(color), roughness: 0.4, metalness: 0, specularIntensity: 0 });
  const side = new THREE.MeshPhysicalMaterial({ color: new THREE.Color(color).lerp(new THREE.Color('#ffffff'), SIDE_LIFT), roughness: 0.5, metalness: 0, specularIntensity: 0.35, envMapIntensity: 0.5 });
  for (const m of [face, side]) Object.assign(m, { transparent: true, opacity: 1, depthWrite: true, depthTest: true }); // drawn on top of the flat cards
  const object = new THREE.Group();
  const letters = glyphs.map((g) => {
    // Built round the letter's own middle, so it pops in from there
    const mx = (g.ink.left + g.ink.right) / 2, my = (g.ink.top + g.ink.bottom) / 2;
    const at = (x, y) => [g.x + x - mx, y + my]; // font units (y up) -> round the letter's middle (y up)
    const path = new THREE.ShapePath();
    for (const { type, n } of g.cmds) {
      const p = []; for (let i = 0; i < n.length; i += 2) p.push(...at(n[i], n[i + 1]));
      if (type === 'M') path.moveTo(...p);
      else if (type === 'L') path.lineTo(...p);
      else if (type === 'Q') path.quadraticCurveTo(...p);
      else if (type === 'C') path.bezierCurveTo(...p);
    }
    const geometry = new THREE.ExtrudeGeometry(path.toShapes(), {
      depth: DEPTH - 2 * BEVEL, bevelEnabled: true, bevelThickness: BEVEL, bevelSize: BEVEL * 0.6, bevelSegments: 2, curveSegments: 5,
    });
    geometry.translate(0, 0, -(DEPTH - 2 * BEVEL) / 2); // centred on z = 0, so it turns round its middle
    const mesh = new THREE.Mesh(geometry, [face, side]);
    mesh.renderOrder = 2;
    mesh.userData.middle = { x: mx, y: my };
    object.add(mesh);
    return mesh;
  });
  let current = null; // the layout in use
  function use(L) {
    current = L;
    letters.forEach((mesh, i) => {
      const { x, y } = mesh.userData.middle, o = L.offsets[i];
      mesh.position.set(x + o.dx - BOX.cx, BOX.cy - (y + o.dy), 0);
    });
  }
  use(LAYOUTS[0]);
  // The letters after the T, in order, each popping in over its own part of the typing
  const typed = letters.slice(1), step = (1 - GROW_STEP) / Math.max(1, typed.length - 1);

  return {
    object,
    setGrow(g) {
      typed.forEach((mesh, i) => {
        const u = clamp01((g - i * step) / GROW_STEP);
        mesh.visible = u > 0;
        mesh.scale.setScalar(Math.max(0.001, easeOutBack(u)));
      });
    },
    // One line or two, whichever is bigger in this slot; it fills the slot's width,
    // or its height if that is tighter
    fit(slot) {
      const best = LAYOUTS.reduce((a, b) => (scaleIn(b, slot) > scaleIn(a, slot) ? b : a));
      if (best !== current) use(best);
      return BOX.size * scaleIn(best, slot);
    },
    /** Where the T sits in the layout in use (drawing units, y down). */
    letterBounds: () => ({ ...current.inks[0] }),
    /** The box round the whole heading in the layout in use (its hitbox). */
    bounds: () => ({ ...current.ink }),
    setColor(c) {
      face.color.set(c);
      side.color.set(c).lerp(new THREE.Color('#ffffff'), SIDE_LIFT);
    },
    dispose() {
      letters.forEach((m) => m.geometry.dispose());
      face.dispose(); side.dispose();
    },
  };
}
