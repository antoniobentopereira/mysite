// The Case Hero, stand-in: a plain solid T, pushed out into depth (extruded),
// in heavy black. It will be replaced by "The case." typed out in 3D letters
// (T-portal ticket 03); until then it only proves the Hero slot works.
//
// Same contract as heroes/norte-3d.js:
// createHero(THREE, { color }) returns
//   object       a Three.js group, its units a square box BOX.size wide around
//                the T (x right, y up, the middle of the box at 0, 0)
//   setGrow(g)   nothing to grow yet (the stand-in is just the T)
//   dispose()

// The T in drawing units (y down, like the screen): a bar on a stem
const BAR = { left: 0, right: 100, top: 0, bottom: 26 };
const STEM = { left: 36, right: 64, bottom: 120 };
const OUTLINE = [
  [BAR.left, BAR.top], [BAR.right, BAR.top], [BAR.right, BAR.bottom], [STEM.right, BAR.bottom],
  [STEM.right, STEM.bottom], [STEM.left, STEM.bottom], [STEM.left, BAR.bottom], [BAR.left, BAR.bottom],
];
const DEPTH = 22, BEVEL = 2.5;

export const TILT = { y: -0.35 };
export const BOX = {
  size: Math.max(BAR.right - BAR.left, STEM.bottom - BAR.top) * 1.08,
  cx: (BAR.left + BAR.right) / 2, cy: (BAR.top + STEM.bottom) / 2,
};
/** On launch it shoots straight up. */
export const ARROW_DIR = { x: 0, y: -1 };

/** Where the T sits, in drawing units (y down), to fit it over the title's T. */
export function letterBounds() {
  return { left: BAR.left, top: BAR.top, right: BAR.right, bottom: STEM.bottom };
}

export function createHero(THREE, { color }) {
  const paint = new THREE.MeshStandardMaterial({
    color: new THREE.Color(color), roughness: 0.45, metalness: 0,
    // In the scene's see-through pass, so it draws on top of the flat cards
    transparent: true, opacity: 1, depthWrite: true, depthTest: true,
  });
  const shape = new THREE.Shape(OUTLINE.map(([u, v]) => new THREE.Vector2(u - BOX.cx, BOX.cy - v)));
  const geometry = new THREE.ExtrudeGeometry(shape, {
    depth: DEPTH - 2 * BEVEL, bevelEnabled: true, bevelThickness: BEVEL, bevelSize: BEVEL, bevelSegments: 2, curveSegments: 1,
  });
  geometry.translate(0, 0, -(DEPTH - 2 * BEVEL) / 2); // centred on z = 0, so it turns around its middle
  const mesh = new THREE.Mesh(geometry, paint);
  mesh.renderOrder = 2;
  const object = new THREE.Group();
  object.add(mesh);
  return {
    object,
    setGrow() {},
    dispose() { geometry.dispose(); paint.dispose(); },
  };
}
