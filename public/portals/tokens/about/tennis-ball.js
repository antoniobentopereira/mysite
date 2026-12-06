// About Token: a tennis ball, built in code (no model file). Fuzzy optic-yellow
// felt with the white curved seam that wraps round it like a baseball's.
// Follows the 3D Token contract described in tokens/norte/compass.js.

const R = 0.44; // ball radius
const SEAM = 0.014; // seam thickness
// The seam's shape: a curve that stays exactly on the ball (A + B = 1).
// B is how far it swings away from a plain circle round the middle.
const A = 0.72, B = 0.28;

export function createToken(THREE) {
  const object = new THREE.Group();
  const geometries = [], materials = [];
  const keep = (g) => { geometries.push(g); return g; };
  const mat = (m) => { materials.push(m); return m; };

  // Felt: no shine at all, with a pale soft glow at the edges (sheen) like fuzz
  const felt = mat(new THREE.MeshPhysicalMaterial({ color: '#cfe23a', roughness: 1, sheen: 1, sheenColor: '#f6ffc4', sheenRoughness: 0.7 }));
  const seam = mat(new THREE.MeshStandardMaterial({ color: '#f7f4ec', roughness: 0.55 }));

  const ball = new THREE.Group();
  ball.rotation.set(0.35, Math.PI / 4, 0.25); // tipped so the seam's S-curve faces the front
  object.add(ball);
  ball.add(new THREE.Mesh(keep(new THREE.SphereGeometry(R, 64, 40)), felt));

  const points = [];
  for (let i = 0; i < 120; i++) {
    const t = (i / 120) * Math.PI * 2;
    points.push(new THREE.Vector3(
      A * Math.cos(t) + B * Math.cos(3 * t),
      A * Math.sin(t) - B * Math.sin(3 * t),
      2 * Math.sqrt(A * B) * Math.sin(2 * t),
    ).multiplyScalar(R));
  }
  const curve = new THREE.CatmullRomCurve3(points, true);
  ball.add(new THREE.Mesh(keep(new THREE.TubeGeometry(curve, 360, SEAM, 8, true)), seam));

  return {
    object,
    dispose() {
      geometries.forEach((g) => g.dispose());
      materials.forEach((m) => m.dispose());
    },
  };
}
