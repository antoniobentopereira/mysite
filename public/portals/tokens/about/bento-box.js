// About Token: a bento box, built in code (no model file). A glossy red lacquer
// tray, open toward the visitor, with its lid lifted off behind it. Three
// compartments: rice with a red umeboshi plum, salmon slices, and greens.
// Follows the 3D Token contract described in tokens/norte/compass.js.

const W = 0.8, H = 0.58; // tray size (its opening faces the visitor, +z)
const DEPTH = 0.16; // wall height
const WALL = 0.035, CORNER = 0.06;
const FLOOR = -DEPTH / 2 + 0.03; // the inside floor, where the food sits
const SPLIT = 0.03; // x where the rice compartment ends and the right column starts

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
  const rounded = (w, h, r) => {
    const s = new THREE.Shape();
    s.moveTo(-w / 2 + r, -h / 2);
    s.lineTo(w / 2 - r, -h / 2); s.quadraticCurveTo(w / 2, -h / 2, w / 2, -h / 2 + r);
    s.lineTo(w / 2, h / 2 - r); s.quadraticCurveTo(w / 2, h / 2, w / 2 - r, h / 2);
    s.lineTo(-w / 2 + r, h / 2); s.quadraticCurveTo(-w / 2, h / 2, -w / 2, h / 2 - r);
    s.lineTo(-w / 2, -h / 2 + r); s.quadraticCurveTo(-w / 2, -h / 2, -w / 2 + r, -h / 2);
    return s;
  };
  const slab = (shape, depth) => new THREE.ExtrudeGeometry(shape, { depth, bevelEnabled: true, bevelThickness: 0.008, bevelSize: 0.008, bevelSegments: 2, curveSegments: 6 });

  const lacquer = mat(new THREE.MeshPhysicalMaterial({ color: '#d6232c', roughness: 0.25, clearcoat: 1, clearcoatRoughness: 0.06 }));
  const inside = mat(new THREE.MeshPhysicalMaterial({ color: '#2a1410', roughness: 0.35, clearcoat: 0.8 }));
  const rice = mat(new THREE.MeshStandardMaterial({ color: '#fbf6e6', roughness: 0.95 }));
  const plum = mat(new THREE.MeshPhysicalMaterial({ color: '#b0141e', roughness: 0.35, clearcoat: 0.5 }));
  const salmon = mat(new THREE.MeshPhysicalMaterial({ color: '#f08a1c', roughness: 0.45, clearcoat: 0.3 }));
  const fat = mat(new THREE.MeshStandardMaterial({ color: '#ffe3c4', roughness: 0.6 }));
  const green = mat(new THREE.MeshStandardMaterial({ color: '#14803c', roughness: 0.75 }));
  const leaf = mat(new THREE.MeshStandardMaterial({ color: '#7ed957', roughness: 0.7 }));

  const box = new THREE.Group();
  box.rotation.set(-0.3, 0.22, 0); // turned a little so the walls show their depth
  object.add(box);

  // Lid: lifted off and leaning behind the tray, peeking out above it
  const lid = add(box, slab(rounded(W, H, CORNER), 0.04), lacquer, [0, 0.1, -DEPTH / 2 - 0.07]);
  lid.rotation.z = 0.1;

  // Tray: a dark floor inside a red frame (a rounded rectangle with a rounded hole)
  const frame = rounded(W, H, CORNER);
  frame.holes.push(rounded(W - 2 * WALL, H - 2 * WALL, CORNER - WALL / 2));
  add(box, slab(frame, DEPTH), lacquer, [0, 0, -DEPTH / 2]);
  add(box, slab(rounded(W, H, CORNER), 0.03), lacquer, [0, 0, -DEPTH / 2]); // back
  add(box, new THREE.BoxGeometry(W - 2 * WALL, H - 2 * WALL, 0.004), inside, [0, 0, FLOOR + 0.002]);

  // Dividers: one up the middle, one across the right column
  const left = -W / 2 + WALL, right = W / 2 - WALL, top = H / 2 - WALL, bottom = -H / 2 + WALL;
  add(box, new THREE.BoxGeometry(0.022, H - 2 * WALL, DEPTH - 0.03), lacquer, [SPLIT, 0, FLOOR + (DEPTH - 0.03) / 2]);
  add(box, new THREE.BoxGeometry(right - SPLIT, 0.022, DEPTH - 0.03), lacquer, [(right + SPLIT) / 2, 0, FLOOR + (DEPTH - 0.03) / 2]);

  // Rice: a soft white block with a red plum in the middle
  const riceW = SPLIT - left - 0.03, riceH = top - bottom - 0.03;
  add(box, slab(rounded(riceW, riceH, 0.04), 0.07), rice, [(left + SPLIT) / 2, 0, FLOOR]); // sits below the rim
  add(box, new THREE.SphereGeometry(0.045, 20, 14), plum, [(left + SPLIT) / 2, 0, FLOOR + 0.085]);
  // A few grains catching the light
  for (const [x, y] of [[-0.25, 0.15], [-0.12, -0.17], [-0.28, -0.08], [-0.06, 0.12], [-0.2, 0.02]]) {
    const g = add(box, new THREE.SphereGeometry(0.012, 8, 6), rice, [x, y, FLOOR + 0.082]);
    g.scale.set(1.8, 1, 1);
    g.rotation.z = x * 7;
  }

  // Salmon: three slices, top right, each with pale stripes of fat
  const cx = (right + SPLIT) / 2, cellW = right - SPLIT - 0.05;
  for (let i = 0; i < 3; i++) {
    const slice = new THREE.Group();
    slice.position.set(cx, top / 2 + 0.005 + (i - 1) * 0.07, FLOOR + 0.03 + i * 0.012);
    slice.rotation.x = -0.25;
    box.add(slice);
    add(slice, new THREE.BoxGeometry(cellW, 0.075, 0.04), salmon);
    for (const x of [-0.08, 0, 0.08]) add(slice, new THREE.BoxGeometry(0.008, 0.077, 0.042), fat, [x + i * 0.01, 0, 0]);
  }

  // Greens: little broccoli florets, bottom right
  const florets = [[0.1, -0.08, 0.05], [0.2, -0.07, 0.045], [0.3, -0.09, 0.05], [0.14, -0.18, 0.05], [0.24, -0.18, 0.055], [0.31, -0.2, 0.04]];
  for (const [x, y, r] of florets) {
    add(box, new THREE.SphereGeometry(r, 16, 12), green, [x, y, FLOOR + r * 0.9]);
    add(box, new THREE.SphereGeometry(r * 0.45, 10, 8), leaf, [x + r * 0.3, y + r * 0.3, FLOOR + r * 1.6]);
  }

  return {
    object,
    dispose() {
      geometries.forEach((g) => g.dispose());
      materials.forEach((m) => m.dispose());
    },
  };
}
