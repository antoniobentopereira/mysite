// About Token: a mug of beer, built in code (no model file). A clear glass mug
// with a handle, golden beer inside, a few rising bubbles and a white head of foam
// spilling over the rim. The glass is turned from an outline, like the rocket.
// Follows the 3D Token contract described in tokens/norte/compass.js.

// The glass's outline, turned round its upright axis: [radius, height].
// Up the outside, over the rim, back down the inside, a thick base.
const BEER_R = 0.196, BEER_BOTTOM = -0.31, BEER_TOP = 0.2; // the beer fills the glass's inside
const GLASS = [[0, -0.38], [0.19, -0.38], [0.208, -0.365], [0.215, -0.33], [0.222, 0.27],
  [0.224, 0.3], [0.212, 0.305], [0.204, 0.29], [0.198, BEER_BOTTOM], [0, BEER_BOTTOM]];
const SHIFT = -0.06; // the handle sticks out right: nudge the mug left to centre it all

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

  // Clear glass: see-through, glossy, drawn after the beer so the beer shows through
  const glass = mat(new THREE.MeshPhysicalMaterial({ color: '#f4fbff', roughness: 0.05, clearcoat: 1, clearcoatRoughness: 0.03, transparent: true, opacity: 0.3, depthWrite: false }));
  const beer = mat(new THREE.MeshPhysicalMaterial({ color: '#eda20c', emissive: '#7a3c00', emissiveIntensity: 0.25, roughness: 0.15, clearcoat: 0.6 }));
  const foam = mat(new THREE.MeshStandardMaterial({ color: '#fffaf0', roughness: 0.95 }));
  const bubble = mat(new THREE.MeshStandardMaterial({ color: '#fff3c2', emissive: '#fff3c2', emissiveIntensity: 0.3, roughness: 0.3 }));

  const mug = new THREE.Group();
  mug.position.x = SHIFT;
  mug.rotation.x = 0.28; // tipped toward the visitor so the foam shows on top
  object.add(mug);

  // The beer: a solid golden column filling the glass
  add(mug, lathe([[0, BEER_BOTTOM], [BEER_R, BEER_BOTTOM], [BEER_R, BEER_TOP], [0, BEER_TOP]]), beer);

  // Bubbles rising just inside the front of the glass
  const rising = [];
  for (let i = 0; i < 7; i++) {
    const a = -0.9 + i * 0.3;
    const b = add(mug, new THREE.SphereGeometry(0.009 + (i % 3) * 0.003, 8, 6), bubble, [Math.sin(a) * (BEER_R + 0.001), 0, Math.cos(a) * (BEER_R + 0.001)]);
    rising.push({ mesh: b, y: Math.random(), speed: 0.12 + (i % 4) * 0.04 });
  }

  // The head: a soft cream disc and a heap of foam bubbles bulging over the rim
  add(mug, new THREE.CylinderGeometry(0.212, BEER_R, 0.1, 40), foam, [0, BEER_TOP + 0.05, 0]);
  const blobs = [[0, 0.34, 0, 0.13], [0.12, 0.31, 0.06, 0.09], [-0.11, 0.32, 0.07, 0.1], [0.05, 0.31, -0.12, 0.1],
    [-0.08, 0.3, -0.1, 0.09], [0.16, 0.29, -0.06, 0.08], [-0.17, 0.29, -0.02, 0.08], [0.02, 0.3, 0.15, 0.08]];
  for (const [x, y, z, r] of blobs) {
    const m = add(mug, new THREE.SphereGeometry(r, 20, 14), foam, [x, y, z]);
    m.scale.y = 0.75;
  }
  // A drip running down the front, over the rim
  const drip = add(mug, new THREE.SphereGeometry(0.03, 12, 10), foam, [0.07, 0.25, 0.215]);
  drip.scale.set(0.9, 1.8, 0.6);

  // The glass and its handle (half a ring on the right)
  add(mug, lathe(GLASS), glass);
  const handle = add(mug, new THREE.TorusGeometry(0.12, 0.032, 14, 32, Math.PI), glass, [0.2, -0.03, 0]);
  handle.rotation.z = -Math.PI / 2;

  return {
    object,
    update(dt) {
      // Bubbles drift up through the beer, then start again at the bottom
      for (const b of rising) {
        b.y = (b.y + (b.speed * dt) / 1000) % 1;
        b.mesh.position.y = BEER_BOTTOM + 0.02 + b.y * (BEER_TOP - BEER_BOTTOM - 0.04);
      }
    },
    dispose() {
      geometries.forEach((g) => g.dispose());
      materials.forEach((m) => m.dispose());
    },
  };
}
