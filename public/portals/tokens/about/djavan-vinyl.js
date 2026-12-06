// About Token: the Djavan (1978) vinyl, built in code. A thin square sleeve with
// the real album front cover on one side and the real back cover on the other,
// and the black disc peeking out of the open side (the right, seen from the front).
// slideDisc(amount) slides the disc out: 0 resting, 1 halfway out (ticket 09).
// Follows the 3D Token contract described in tokens/norte/compass.js.

const SIZE = 0.84; // sleeve width and height
const THICK = 0.028; // sleeve thickness
const R = 0.4; // disc radius
const DISC = 0.008; // disc thickness
const PEEK = 0.1; // how far the disc sticks out of the sleeve when resting
const REST = SIZE / 2 + PEEK - R; // disc centre x when resting
const OUT = SIZE / 2; // disc centre x when halfway out

export function createToken(THREE) {
  const object = new THREE.Group();
  const geometries = [], materials = [], textures = [], images = [];
  const keep = (g) => { geometries.push(g); return g; };
  const mat = (m) => { materials.push(m); return m; };
  const add = (parent, geometry, material, [x, y, z] = [0, 0, 0]) => {
    const m = new THREE.Mesh(keep(geometry), material);
    m.position.set(x, y, z);
    parent.add(m);
    return m;
  };
  // A cover image next to this module. Loaded in the browser only (tests run
  // without one); the sleeve shows its plain colour until the image arrives.
  const cover = (name) => {
    const tex = new THREE.Texture();
    tex.colorSpace = THREE.SRGBColorSpace;
    textures.push(tex);
    if (typeof Image !== 'undefined') {
      const img = new Image();
      img.onload = () => { tex.image = img; tex.needsUpdate = true; };
      img.src = new URL(name, import.meta.url).href;
      images.push(img);
    }
    return tex;
  };

  const card = mat(new THREE.MeshStandardMaterial({ color: '#16130c', roughness: 0.8 }));
  const front = mat(new THREE.MeshStandardMaterial({ map: cover('djavan-front.webp'), roughness: 0.55 }));
  const back = mat(new THREE.MeshStandardMaterial({ map: cover('djavan-back.webp'), roughness: 0.55 }));
  const vinyl = mat(new THREE.MeshPhysicalMaterial({ color: '#0c0b08', roughness: 0.28, clearcoat: 1, clearcoatRoughness: 0.15 }));
  const groove = mat(new THREE.MeshStandardMaterial({ color: '#2b2920', roughness: 0.35 }));
  const label = mat(new THREE.MeshStandardMaterial({ color: '#d9822b', roughness: 0.6 }));

  const record = new THREE.Group();
  record.rotation.set(-0.12, -0.28, 0); // turned a little so the sleeve's edge and the disc show
  object.add(record);

  // Sleeve: a thin box; its faces are +x, -x, +y, -y, +z (front), -z (back)
  add(record, new THREE.BoxGeometry(SIZE, SIZE, THICK), [card, card, card, card, front, back]);

  // Disc: black and glossy, with a few lighter grooves and the orange label on both faces
  const disc = new THREE.Group();
  disc.position.x = REST;
  record.add(disc);
  add(disc, new THREE.CylinderGeometry(R, R, DISC, 96), vinyl).rotation.x = Math.PI / 2;
  for (const side of [1, -1]) {
    const z = side * (DISC / 2 + 0.001);
    for (const r of [0.37, 0.3, 0.23]) add(disc, new THREE.TorusGeometry(r, 0.0025, 4, 96), groove, [0, 0, z]);
    const l = add(disc, new THREE.CircleGeometry(0.13, 48), label, [0, 0, z]);
    if (side < 0) l.rotation.y = Math.PI; // face the back
    const hole = add(disc, new THREE.CircleGeometry(0.012, 16), vinyl, [0, 0, z + side * 0.001]);
    if (side < 0) hole.rotation.y = Math.PI;
  }

  return {
    object,
    slideDisc(amount) {
      disc.position.x = REST + Math.min(Math.max(amount, 0), 1) * (OUT - REST);
    },
    dispose() {
      images.forEach((img) => { img.onload = null; });
      geometries.forEach((g) => g.dispose());
      materials.forEach((m) => m.dispose());
      textures.forEach((t) => t.dispose());
    },
  };
}
