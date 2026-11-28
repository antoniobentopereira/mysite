// Norte Token: a little rocket, built in code (no model file). Glossy white body
// with a red nose, a blue porthole, red fins and a flickering flame. It leans
// up and to the right, rising like Norte's arrow.
// Follows the 3D Token contract described in compass.js.

const LEAN = -0.55; // radians: tipped to point up-right

// The body's outline, turned round its upright axis: [radius, height]
const BODY_R = 0.152; // at its widest, where the porthole sits
const NOSE_R = 0.14, NOSE_Y = 0.14; // where the red nose meets the white body
const BODY = [[0, -0.27], [0.1, -0.27], [0.135, -0.2], [BODY_R, -0.08], [BODY_R, 0.04], [NOSE_R, NOSE_Y]];
const NOSE = [[NOSE_R, NOSE_Y], [0.115, 0.24], [0.075, 0.32], [0.035, 0.365], [0, 0.38]];

export function createToken(THREE) {
  const object = new THREE.Group();
  const geometries = [], materials = [];
  const keep = (g) => { geometries.push(g); return g; };
  const mat = (m) => { materials.push(m); return m; };
  const add = (parent, geometry, material, [x, y, z] = [0, 0, 0]) => {
    const m = new THREE.Mesh(keep(geometry), material);
    m.position.set(x, y, z);
    parent.add(m);
    return m;
  };
  const lathe = (points) => new THREE.LatheGeometry(points.map(([r, y]) => new THREE.Vector2(r, y)), 48);

  const paint = mat(new THREE.MeshPhysicalMaterial({ color: '#f7f4ec', roughness: 0.3, clearcoat: 1, clearcoatRoughness: 0.08 }));
  const red = mat(new THREE.MeshPhysicalMaterial({ color: '#d6232c', roughness: 0.3, clearcoat: 1, clearcoatRoughness: 0.1 }));
  const steel = mat(new THREE.MeshStandardMaterial({ color: '#9a9890', metalness: 0.8, roughness: 0.3 }));
  const dark = mat(new THREE.MeshStandardMaterial({ color: '#3b3b3b', metalness: 0.7, roughness: 0.45 }));
  const glass = mat(new THREE.MeshPhysicalMaterial({ color: '#0f6f9e', roughness: 0.08, clearcoat: 1, metalness: 0.2 }));
  const fire = mat(new THREE.MeshStandardMaterial({ color: '#f08a1c', emissive: '#f08a1c', emissiveIntensity: 0.9, roughness: 1 }));
  const core = mat(new THREE.MeshStandardMaterial({ color: '#ffe066', emissive: '#ffd21f', emissiveIntensity: 1, roughness: 1 }));

  const rocket = new THREE.Group();
  rocket.position.y = 0.07; // the flame hangs low: lift it so the whole thing sits round the middle
  object.add(rocket);
  object.rotation.z = LEAN;

  add(rocket, lathe(BODY), paint);
  add(rocket, lathe(NOSE), red);
  add(rocket, new THREE.TorusGeometry(NOSE_R + 0.001, 0.008, 8, 48), red, [0, NOSE_Y, 0]).rotation.x = Math.PI / 2; // the seam under the nose

  // Porthole on the front: blue glass in a steel rim
  add(rocket, new THREE.TorusGeometry(0.058, 0.014, 12, 40), steel, [0, 0, BODY_R - 0.004]);
  const pane = add(rocket, new THREE.SphereGeometry(0.052, 24, 16), glass, [0, 0, BODY_R - 0.012]);
  pane.scale.z = 0.45;

  // Three fins: left, right and back, swept down and out
  const fin = new THREE.Shape();
  fin.moveTo(0, 0.02); fin.lineTo(0.12, -0.15); fin.lineTo(0.125, -0.27); fin.lineTo(0, -0.2); fin.closePath();
  const finGeometry = keep(new THREE.ExtrudeGeometry(fin, { depth: 0.03, bevelEnabled: true, bevelThickness: 0.006, bevelSize: 0.006, bevelSegments: 2 }));
  finGeometry.translate(0.12, -0.02, -0.015); // its root against the body, centred in depth
  for (const a of [0, Math.PI, Math.PI / 2]) { // +x, -x, back (-z)
    const m = new THREE.Mesh(finGeometry, red);
    m.rotation.y = a;
    rocket.add(m);
  }

  // Nozzle and flame (the flame's cones point down, from their wide top)
  add(rocket, new THREE.CylinderGeometry(0.075, 0.098, 0.06, 32), dark, [0, -0.3, 0]);
  const flame = new THREE.Group();
  flame.position.y = -0.33;
  rocket.add(flame);
  const cone = (r, h) => { const g = new THREE.CylinderGeometry(r, 0, h, 24); g.translate(0, -h / 2, 0); return g; };
  // A short, wide yellow flare at the nozzle; the longer, thinner orange tongue
  // pokes out of it, so both show
  add(flame, cone(0.07, 0.13), core);
  add(flame, cone(0.05, 0.26), fire);

  // The flame flickers: two wobbles out of step, so it never looks like a loop
  let t = Math.random() * 1000;
  return {
    object,
    update(dt) {
      t += dt / 1000;
      flame.scale.y = 1 + 0.12 * Math.sin(t * 23) + 0.07 * Math.sin(t * 37 + 1.3);
      flame.scale.x = flame.scale.z = 1 + 0.05 * Math.sin(t * 29 + 0.7);
    },
    dispose() {
      geometries.forEach((g) => g.dispose());
      materials.forEach((m) => m.dispose());
    },
  };
}
