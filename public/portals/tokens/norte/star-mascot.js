// Norte Token: Norte's spiky yellow star mascot, built in code (no model file).
// A puffy star with uneven spikes, like in Norte's drawings, glossy like a vinyl
// toy (same yellow as the compass), with dot eyes and an open pink mouth on the front. It blinks now and then.
// Follows the 3D Token contract described in compass.js.

// The spikes, going round from the top: [angle in degrees, length]. Uneven on
// purpose, like the hand-drawn star (a long one up top, short stubby ones between).
const SPIKES = [
  [90, 0.47], [125, 0.36], [158, 0.45], [196, 0.33], [228, 0.42],
  [262, 0.34], [298, 0.44], [334, 0.32], [10, 0.46], [50, 0.37],
];
const INNER = 0.235; // radius of the valleys between spikes
const DEPTH = 0.1; // thickness of the flat part; the rounded edge adds to it
const ROUND = 0.045; // how far the edge rounds over, front and back
const FRONT = DEPTH / 2 + ROUND; // the front surface, where the face sits

export function createToken(THREE) {
  const object = new THREE.Group();
  const geometries = [], materials = [];
  const keep = (g) => { geometries.push(g); return g; };
  const mat = (m) => { materials.push(m); return m; };
  const add = (parent, geometry, material, [x, y, z] = [0, 0, 0], [sx, sy, sz] = [1, 1, 1]) => {
    const m = new THREE.Mesh(keep(geometry), material);
    m.position.set(x, y, z);
    m.scale.set(sx, sy, sz);
    parent.add(m);
    return m;
  };

  const yellow = mat(new THREE.MeshPhysicalMaterial({ color: '#f2c200', roughness: 0.4, clearcoat: 0.7, clearcoatRoughness: 0.15 }));
  const ink = mat(new THREE.MeshStandardMaterial({ color: '#1d1a10', roughness: 0.4 }));
  const pink = mat(new THREE.MeshPhysicalMaterial({ color: '#ff7bb5', roughness: 0.35, clearcoat: 0.5 }));

  // The star: an outline of tips and valleys, extruded with a soft rounded edge
  const sorted = [...SPIKES].sort((a, b) => a[0] - b[0]);
  const star = new THREE.Shape();
  sorted.forEach(([deg, len], i) => {
    const next = sorted[(i + 1) % sorted.length][0] + (i === sorted.length - 1 ? 360 : 0);
    const a = (deg * Math.PI) / 180, v = (((deg + next) / 2) * Math.PI) / 180;
    if (i === 0) star.moveTo(Math.cos(a) * len, Math.sin(a) * len);
    else star.lineTo(Math.cos(a) * len, Math.sin(a) * len);
    star.lineTo(Math.cos(v) * INNER, Math.sin(v) * INNER);
  });
  star.closePath();
  const body = keep(new THREE.ExtrudeGeometry(star, {
    depth: DEPTH, curveSegments: 1,
    bevelEnabled: true, bevelThickness: ROUND, bevelSize: 0.022, bevelOffset: -0.022, bevelSegments: 6,
  }));
  body.translate(0, 0, -DEPTH / 2); // centred front to back
  object.add(new THREE.Mesh(body, yellow));

  // The face, big enough to read at the smallest Token size (about 54 px)
  const eyes = new THREE.Group();
  eyes.position.set(0, 0.05, FRONT - 0.005);
  object.add(eyes);
  const eye = keep(new THREE.SphereGeometry(0.04, 20, 14));
  for (const x of [-0.085, 0.085]) add(eyes, eye, ink, [x, 0, 0], [0.85, 1.15, 0.45]);

  // Open mouth: a dark oval with a pink tongue filling its lower part
  add(object, new THREE.SphereGeometry(0.078, 24, 16), ink, [0, -0.07, FRONT - 0.008], [1, 0.8, 0.35]);
  add(object, new THREE.SphereGeometry(0.064, 24, 16), pink, [0, -0.09, FRONT - 0.002], [1, 0.62, 0.35]);

  // The uneven spikes reach further up than down: shift everything so the star
  // sits centred in its box, as the scene expects
  body.computeBoundingBox();
  const { min, max } = body.boundingBox;
  const dx = (min.x + max.x) / 2, dy = (min.y + max.y) / 2;
  object.children.forEach((c) => { c.position.x -= dx; c.position.y -= dy; });

  // Blink: eyes squash shut for a moment every few seconds
  const BLINK = 130; // ms
  let wait = 1500 + Math.random() * 3000, shut = 0;
  return {
    object,
    update(dt) {
      if (shut > 0) {
        shut -= dt;
        if (shut <= 0) wait = 2500 + Math.random() * 3500;
      } else if ((wait -= dt) <= 0) shut = BLINK;
      eyes.scale.y = shut > 0 ? 0.15 : 1;
    },
    dispose() {
      geometries.forEach((g) => g.dispose());
      materials.forEach((m) => m.dispose());
    },
  };
}
