// Case Token: a wedding cake, built in code (no model file). Three white tiers
// turned from one outline round the cake's upright axis (like the rocket), each
// with a pink ribbon and a row of mist-blue pearls at its foot, on a navy board,
// with a pink heart on top.
// Follows the 3D Token contract described in tokens/norte/compass.js.

// Bash's colours
const NAVY = '#0E1632', MIST = '#C3D3EC', PINK = '#E0193F', PAPER = '#F6F8FC';

// The tiers, bottom to top: [radius, bottom, top]
const TIERS = [[0.4, -0.45, -0.2], [0.29, -0.2, 0.02], [0.18, 0.02, 0.2]];
const EDGE = 0.012; // the soft round-off at each tier's corners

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

  const icing = mat(new THREE.MeshPhysicalMaterial({ color: PAPER, roughness: 0.55, clearcoat: 0.4, clearcoatRoughness: 0.4 }));
  const ribbon = mat(new THREE.MeshPhysicalMaterial({ color: PINK, roughness: 0.3, sheen: 1, sheenColor: '#ff8fa6' }));
  const pearl = mat(new THREE.MeshPhysicalMaterial({ color: MIST, roughness: 0.15, clearcoat: 1, clearcoatRoughness: 0.05 }));
  const board = mat(new THREE.MeshStandardMaterial({ color: NAVY, metalness: 0.3, roughness: 0.4 }));

  // The whole cake as one outline [radius, height], from the bottom centre up,
  // stepping in at each tier, turned round its axis
  const outline = [[0, TIERS[0][1]]];
  for (const [r, y0, y1] of TIERS) {
    outline.push([r - EDGE, y0], [r, y0 + EDGE], [r, y1 - EDGE], [r - EDGE, y1]);
  }
  outline.push([0, TIERS[TIERS.length - 1][2]]);
  add(object, new THREE.LatheGeometry(outline.map(([r, y]) => new THREE.Vector2(r, y)), 64), icing);

  // The navy cake board underneath
  add(object, new THREE.CylinderGeometry(0.46, 0.46, 0.03, 64), board, [0, -0.465, 0]);

  // A ribbon round each tier, a little above its foot, and a row of pearls below it
  const pearlGeometry = keep(new THREE.SphereGeometry(0.018, 12, 8));
  for (const [r, y0, y1] of TIERS) {
    const band = 0.035;
    add(object, new THREE.CylinderGeometry(r + 0.004, r + 0.004, band, 64, 1, true), ribbon, [0, y0 + (y1 - y0) * 0.45, 0]);
    const count = Math.round((2 * Math.PI * r) / 0.06);
    for (let i = 0; i < count; i++) {
      const a = (i / count) * 2 * Math.PI;
      const m = new THREE.Mesh(pearlGeometry, pearl);
      m.position.set(Math.sin(a) * r, y0 + 0.018, Math.cos(a) * r);
      object.add(m);
    }
  }

  // The heart on top, facing the visitor, on a little stick
  const heart = new THREE.Shape();
  heart.moveTo(0, -0.1);
  heart.bezierCurveTo(-0.02, -0.08, -0.11, -0.03, -0.11, 0.03);
  heart.bezierCurveTo(-0.11, 0.08, -0.07, 0.11, -0.04, 0.11);
  heart.bezierCurveTo(-0.02, 0.11, 0, 0.09, 0, 0.075);
  heart.bezierCurveTo(0, 0.09, 0.02, 0.11, 0.04, 0.11);
  heart.bezierCurveTo(0.07, 0.11, 0.11, 0.08, 0.11, 0.03);
  heart.bezierCurveTo(0.11, -0.03, 0.02, -0.08, 0, -0.1);
  const heartGeometry = new THREE.ExtrudeGeometry(heart, { depth: 0.03, bevelEnabled: true, bevelThickness: 0.01, bevelSize: 0.008, bevelSegments: 3, curveSegments: 12 });
  heartGeometry.translate(0, 0, -0.015); // centred in depth
  const top = add(object, heartGeometry, ribbon, [0, 0.34, 0]);
  top.scale.setScalar(0.85);
  add(object, new THREE.CylinderGeometry(0.008, 0.008, 0.07, 8), pearl, [0, 0.235, 0]);

  return {
    object,
    dispose() {
      geometries.forEach((g) => g.dispose());
      materials.forEach((m) => m.dispose());
    },
  };
}
