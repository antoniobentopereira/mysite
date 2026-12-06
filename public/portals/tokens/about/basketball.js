// About Token: a basketball, built in code (no model file). A soft orange ball
// with its eight-panel seams: one round the middle, one over the top, and the two
// curved ones on the sides. Tipped so all of them show from the front.
// Follows the 3D Token contract described in tokens/norte/compass.js.

const R = 0.45; // ball radius
const SEAM = 0.011; // seam thickness (half sunk into the ball, like a groove)
const SIDE = 0.62 * R; // how far the curved seams sit from the centre

export function createToken(THREE) {
  const object = new THREE.Group();
  const geometries = [], materials = [];
  const keep = (g) => { geometries.push(g); return g; };
  const mat = (m) => { materials.push(m); return m; };

  const leather = mat(new THREE.MeshPhysicalMaterial({ color: '#e0661b', roughness: 0.72, sheen: 0.4, sheenColor: '#ffb27a', sheenRoughness: 0.9 }));
  const rubber = mat(new THREE.MeshStandardMaterial({ color: '#1d1a10', roughness: 0.6 }));

  const ball = new THREE.Group();
  ball.rotation.set(0.35, 0.55, 0.12); // tipped so the curved seams read as curves
  object.add(ball);
  ball.add(new THREE.Mesh(keep(new THREE.SphereGeometry(R, 64, 40)), leather));

  // A seam is a thin ring lying on the ball's surface (a torus faces +z by default)
  const ring = (radius, [rx, ry], x = 0) => {
    const m = new THREE.Mesh(keep(new THREE.TorusGeometry(radius, SEAM, 8, 96)), rubber);
    m.rotation.set(rx, ry, 0);
    m.position.x = x;
    ball.add(m);
  };
  ring(R, [Math.PI / 2, 0]); // round the middle
  ring(R, [0, Math.PI / 2]); // over the top, front to back
  const small = Math.sqrt(R * R - SIDE * SIDE); // the curved seams are circles on the sides
  ring(small, [0, Math.PI / 2], SIDE);
  ring(small, [0, Math.PI / 2], -SIDE);

  return {
    object,
    dispose() {
      geometries.forEach((g) => g.dispose());
      materials.forEach((m) => m.dispose());
    },
  };
}
