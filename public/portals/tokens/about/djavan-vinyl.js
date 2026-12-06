// About Token: the Djavan (1978) vinyl, built in code. A thin square sleeve with
// the real album front cover on one side and the real back cover on the other,
// and the black disc peeking out of the open side (the right, seen from the front).
// While its song plays (aim.playing) the disc slides halfway out and spins like
// a record; after, it stops and slides back in. slideDisc(amount) sets the slide
// directly: 0 resting, 1 halfway out.
// Follows the 3D Token contract described in tokens/norte/compass.js.

const SIZE = 0.84; // sleeve width and height
const THICK = 0.028; // sleeve thickness
const R = 0.4; // disc radius
const DISC = 0.008; // disc thickness
const PEEK = 0.1; // how far the disc sticks out of the sleeve when resting
const REST = SIZE / 2 + PEEK - R; // disc centre x when resting
const OUT = SIZE / 2; // disc centre x when halfway out
const SLIDE_MS = 220; // how quickly the disc slides out or back (time constant)
const SPIN = (33.3 / 60) * 2 * Math.PI; // 33⅓ rpm, in radians per second
const SPIN_MS = 350; // how quickly it gets up to speed, or stops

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
  const ink = mat(new THREE.MeshStandardMaterial({ color: '#5a2a0c', roughness: 0.7 }));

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
    // A printed line on the label, so you can see the disc turn
    const mark = add(disc, new THREE.PlaneGeometry(0.14, 0.022), ink, [0, 0.065, z + side * 0.0005]);
    if (side < 0) mark.rotation.y = Math.PI;
    else mark.name = 'label-mark';
    const hole = add(disc, new THREE.CircleGeometry(0.012, 16), vinyl, [0, 0, z + side * 0.001]);
    if (side < 0) hole.rotation.y = Math.PI;
  }

  const slideDisc = (amount) => { disc.position.x = REST + Math.min(Math.max(amount, 0), 1) * (OUT - REST); };
  let out = 0, speed = 0; // how far out (0 to 1), and how fast it spins (rad/s)

  return {
    object,
    slideDisc,
    update(dt, { playing = false } = {}) {
      const ease = (ms) => 1 - Math.exp(-dt / ms);
      out += ((playing ? 1 : 0) - out) * ease(SLIDE_MS);
      speed += ((playing ? SPIN : 0) - speed) * ease(SPIN_MS);
      slideDisc(out);
      disc.rotation.z -= speed * (dt / 1000); // clockwise, seen from the front
    },
    dispose() {
      images.forEach((img) => { img.onload = null; });
      geometries.forEach((g) => g.dispose());
      materials.forEach((m) => m.dispose());
      textures.forEach((t) => t.dispose());
    },
  };
}
