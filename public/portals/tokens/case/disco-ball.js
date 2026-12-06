// Case Token: a disco ball, built in code (no model file). A navy ball covered in
// rows of little mirror tiles (mostly silvery mist, a few Bash pink and blue), each
// tile tilted a touch so they flash one by one as it tumbles. A small cap and loop
// on top, where it would hang. All the tiles are one shape, so it stays cheap to draw.
// Follows the 3D Token contract described in tokens/norte/compass.js.

const R = 0.42; // ball radius (the tiles' surface)
const ROWS = 16; // tile rows from top to bottom
const TILE = 0.86; // each tile's share of its slot (the rest is the dark grout)

// Bash's colours
const NAVY = '#0E1632', MIST = '#C3D3EC', PINK = '#E0193F', BLUE = '#4C97DE';

// A small seeded random, so the ball looks the same every time
function random(seed) {
  return () => {
    seed = (seed * 1664525 + 1013904223) >>> 0;
    return seed / 2 ** 32;
  };
}

export function createToken(THREE) {
  const object = new THREE.Group();
  const geometries = [], materials = [];
  const keep = (g) => { geometries.push(g); return g; };
  const mat = (m) => { materials.push(m); return m; };

  // Tipped, so the rows read as curves. The tilt is built into the tiles' points
  // (turning the whole ball would make its measured box bigger than it is).
  const X = new THREE.Vector3(1, 0, 0), Z = new THREE.Vector3(0, 0, 1);
  const tip = (v) => v.applyAxisAngle(X, 0.3).applyAxisAngle(Z, -0.18);

  // The grout: a dark ball just under the tiles
  const grout = mat(new THREE.MeshStandardMaterial({ color: NAVY, roughness: 0.8 }));
  object.add(new THREE.Mesh(keep(new THREE.SphereGeometry(R * 0.975, 48, 32)), grout));

  // The tiles: flat quads on the sphere, one flat normal each (that's the mirror look)
  const rnd = random(7);
  const positions = [], normals = [], colors = [];
  const color = new THREE.Color();
  const point = (phi, theta) => tip(new THREE.Vector3(Math.sin(phi) * Math.sin(theta), Math.cos(phi), Math.sin(phi) * Math.cos(theta)).multiplyScalar(R));
  const rowStep = Math.PI / ROWS;
  for (let row = 1; row < ROWS; row++) { // row 0 sits under the cap
    const phi = (row + 0.5) * rowStep;
    const count = Math.max(6, Math.round((2 * Math.PI * Math.sin(phi)) / rowStep));
    const step = (2 * Math.PI) / count, shift = rnd() * step;
    const dp = (rowStep * TILE) / 2, dt = (step * TILE) / 2;
    for (let i = 0; i < count; i++) {
      const theta = shift + i * step;
      const a = point(phi - dp, theta - dt), b = point(phi - dp, theta + dt);
      const c = point(phi + dp, theta + dt), d = point(phi + dp, theta - dt);
      // Each tile leans a little its own way, so they catch the light at different moments
      const n = point(phi, theta).normalize();
      n.x += (rnd() - 0.5) * 0.18; n.y += (rnd() - 0.5) * 0.18; n.z += (rnd() - 0.5) * 0.18;
      n.normalize();
      // Wind both triangles so they face outwards
      const faceOut = new THREE.Vector3().subVectors(b, a).cross(new THREE.Vector3().subVectors(c, a)).dot(n) > 0;
      const tris = faceOut ? [a, b, c, a, c, d] : [a, c, b, a, d, c];
      const pick = rnd();
      if (pick < 0.08) color.set(PINK);
      else if (pick < 0.14) color.set(BLUE);
      else color.set(MIST).multiplyScalar(0.85 + rnd() * 0.3);
      for (const v of tris) {
        positions.push(v.x, v.y, v.z);
        normals.push(n.x, n.y, n.z);
        colors.push(color.r, color.g, color.b);
      }
    }
  }
  const tiles = keep(new THREE.BufferGeometry());
  tiles.setAttribute('position', new THREE.Float32BufferAttribute(positions, 3));
  tiles.setAttribute('normal', new THREE.Float32BufferAttribute(normals, 3));
  tiles.setAttribute('color', new THREE.Float32BufferAttribute(colors, 3));
  const mirror = mat(new THREE.MeshStandardMaterial({ vertexColors: true, metalness: 0.9, roughness: 0.14 }));
  object.add(new THREE.Mesh(tiles, mirror));

  // The cap and the loop it hangs from
  const metal = mat(new THREE.MeshStandardMaterial({ color: MIST, metalness: 0.8, roughness: 0.3 }));
  const cap = new THREE.Mesh(keep(new THREE.CylinderGeometry(0.075, 0.095, 0.05, 24)), metal);
  const loop = new THREE.Mesh(keep(new THREE.TorusGeometry(0.035, 0.011, 8, 24)), metal);
  const up = tip(new THREE.Vector3(0, 1, 0));
  cap.position.copy(up).multiplyScalar(R * Math.cos(rowStep) + 0.01);
  loop.position.copy(up).multiplyScalar(R * Math.cos(rowStep) + 0.07);
  for (const m of [cap, loop]) {
    m.rotation.set(0.3, 0, -0.18, 'ZYX'); // the same tip as the tiles
    object.add(m);
  }

  return {
    object,
    dispose() {
      geometries.forEach((g) => g.dispose());
      materials.forEach((m) => m.dispose());
    },
  };
}
