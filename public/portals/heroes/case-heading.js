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
//   fit(slot)    how big the box is drawn to fill its slot ({ width, height } px)
//   dispose(), setColor(c)
// letterBounds() is the T alone, so the flight starts from the title's T. SOLID:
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
const ink = {
  left: Math.min(...glyphs.map((g) => g.ink.left)), right: Math.max(...glyphs.map((g) => g.ink.right)),
  top: Math.min(...glyphs.map((g) => g.ink.top)), bottom: Math.max(...glyphs.map((g) => g.ink.bottom)),
};
/** The Hero's box, in drawing units: its size and its middle ({ size, cx, cy }). */
export const BOX = {
  size: Math.max(ink.right - ink.left, ink.bottom - ink.top) * 1.02,
  cx: (ink.left + ink.right) / 2, cy: (ink.top + ink.bottom) / 2,
};
/** Where the T sits, in drawing units (y down), to fit it over the title's T. */
export const letterBounds = () => ({ ...glyphs[0].ink });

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
    mesh.position.set(mx - BOX.cx, BOX.cy - my, 0);
    object.add(mesh);
    return mesh;
  });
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
    // The heading is wide: it fills the slot's width, or its height if that is tighter
    fit({ width, height }) {
      return BOX.size * Math.min(width / ((ink.right - ink.left) * ROOM), height / ((ink.bottom - ink.top) * ROOM));
    },
    /** The whole heading's outline, in drawing units (its hitbox). */
    bounds: () => ({ ...ink }),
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
