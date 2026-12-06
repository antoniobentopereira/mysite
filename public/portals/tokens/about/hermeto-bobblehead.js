// About Token: a Hermeto Pascoal bobblehead, built in code (no model file).
// A small figure on a round base: dark trousers, a bright shirt, and a big head
// on a coiled spring neck. Pale face, a cloud of white hair and a big white
// beard, bushy white eyebrows, a pink nose, rosy cheeks.
// While his song plays (aim.playing) the head bobs to a beat on its spring;
// when it stops, the spring rings on for a moment and settles.
// Follows the 3D Token contract described in tokens/norte/compass.js.

// The wobble: a damped spring (it rings ~2.5 times a second) pushed by a beat
const STIFF = 250; // spring stiffness (how fast it swings back)
const DAMP = 4.5; // friction (how fast a swing dies out)
const BEAT = 1.9; // beats per second the head sways to (~114 bpm)
const SWAY = 20; // push sideways, once per two beats
const NOD = 22; // push forward, once per beat
const DRIVE_MS = 300; // how quickly the dancing starts and stops (time constant)
const MAX_TILT = 0.35; // radians: never tips over
const STEP = 4; // ms: the spring is worked out in small steps, so it stays steady

const NECK_Y = -0.17; // where the spring stands on the shoulders
const NECK_H = 0.15; // the spring's height
const HEAD_Y = 0.23; // the head's centre above the top of the spring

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
  const ball = (parent, r, material, at, scale) => add(parent, new THREE.SphereGeometry(r, 24, 16), material, at, scale);
  const lathe = (points) => new THREE.LatheGeometry(points.map(([r, y]) => new THREE.Vector2(r, y)), 40);

  // Soft, slightly glossy painted resin, like a real bobblehead
  const paint = (color, roughness = 0.55) => mat(new THREE.MeshPhysicalMaterial({ color, roughness, clearcoat: 0.4, clearcoatRoughness: 0.4 }));
  const base = paint('#8e2a9c');
  const rim = paint('#f2b705', 0.4);
  const trousers = paint('#3b3b14');
  const shirt = paint('#f08a1c');
  const dots = paint('#fff3d6');
  const shoe = paint('#2a2418', 0.4);
  const skin = paint('#f7dccd', 0.6);
  const blush = paint('#f2a7a0', 0.7);
  const white = mat(new THREE.MeshStandardMaterial({ color: '#fbfaf5', roughness: 0.95 })); // hair: matte and fluffy
  const eye = paint('#2a2418', 0.3);
  const metal = mat(new THREE.MeshStandardMaterial({ color: '#c9ccd2', metalness: 0.9, roughness: 0.3 }));

  const figure = new THREE.Group();
  figure.rotation.x = 0.12; // tipped a little toward the visitor so the face shows
  object.add(figure);

  // The base: a purple puck with a golden rim
  add(figure, new THREE.CylinderGeometry(0.2, 0.21, 0.06, 40), base, [0, -0.47, 0]);
  add(figure, new THREE.TorusGeometry(0.2, 0.008, 8, 40), rim, [0, -0.44, 0]).rotation.x = Math.PI / 2;

  // Shoes, trousers, and a round body in a bright shirt with polka dots
  for (const s of [-1, 1]) ball(figure, 0.05, shoe, [s * 0.055, -0.43, 0.06], [1, 0.6, 1.5]);
  add(figure, lathe([[0, -0.44], [0.11, -0.44], [0.12, -0.38], [0.125, -0.33], [0, -0.33]]), trousers);
  add(figure, lathe([[0, -0.34], [0.13, -0.34], [0.14, -0.28], [0.13, -0.21], [0.09, -0.17], [0, -0.16]]), shirt);
  for (const [a, y] of [[-0.6, -0.3], [0.2, -0.27], [0.8, -0.31], [-0.15, -0.22], [0.55, -0.21], [-0.9, -0.24]]) {
    const r = 0.143 - Math.abs(y + 0.28) * 0.15; // on the shirt's curve
    ball(figure, 0.013, dots, [Math.sin(a) * r, y, Math.cos(a) * r], [1, 1, 0.4]).lookAt(0, y, 0);
  }
  // Arms down by his sides, hands resting on his belly
  for (const s of [-1, 1]) {
    const arm = ball(figure, 0.045, shirt, [s * 0.13, -0.25, 0.03], [1, 1.7, 1]);
    arm.rotation.z = s * 0.35;
    ball(figure, 0.032, skin, [s * 0.1, -0.32, 0.1]);
  }

  // The neck: a metal coil. It leans a little with the head, which does the rest.
  const neck = new THREE.Group();
  neck.position.y = NECK_Y;
  figure.add(neck);
  const coil = [];
  for (let i = 0; i <= 60; i++) {
    const a = (i / 60) * 5 * 2 * Math.PI; // five turns
    coil.push(new THREE.Vector3(Math.cos(a) * 0.035, (i / 60) * NECK_H, Math.sin(a) * 0.035));
  }
  add(neck, new THREE.TubeGeometry(new THREE.CatmullRomCurve3(coil), 120, 0.007, 6), metal);

  // The head, pivoting on top of the spring
  const head = new THREE.Group();
  head.name = 'head';
  head.position.y = NECK_H;
  neck.add(head);
  const face = new THREE.Group();
  face.position.y = HEAD_Y;
  head.add(face);
  ball(face, 0.19, skin, [0, 0, 0], [1, 1.05, 0.95]);
  for (const s of [-1, 1]) ball(face, 0.04, skin, [s * 0.19, -0.01, 0], [0.5, 1, 0.8]); // ears

  // A cloud of white hair: big puffs round the top, sides and back, leaving the face clear
  for (let ring = 0; ring < 3; ring++) {
    const up = [0.85, 0.35, -0.15][ring]; // height of the ring on the head
    const count = [5, 9, 9][ring];
    for (let i = 0; i < count; i++) {
      const a = (i / count) * 2 * Math.PI + ring * 0.3; // round the head, 0 = facing the visitor
      if (ring > 0 && Math.cos(a) > 0.45) continue; // not over the face
      const flat = Math.sqrt(1 - up * up);
      const r = 0.2;
      ball(face, ring === 0 ? 0.11 : 0.1, white, [Math.sin(a) * flat * r, up * r, Math.cos(a) * flat * r - 0.02]);
    }
  }
  ball(face, 0.13, white, [0, 0.17, -0.02], [1.2, 0.8, 1.1]); // the crown

  // A big white beard round the jaw and chin, and a moustache
  for (const [x, y, z, r] of [[0, -0.17, 0.1, 0.1], [-0.1, -0.13, 0.1, 0.085], [0.1, -0.13, 0.1, 0.085],
    [-0.16, -0.05, 0.06, 0.07], [0.16, -0.05, 0.06, 0.07], [-0.06, -0.22, 0.06, 0.08], [0.06, -0.22, 0.06, 0.08], [0, -0.26, 0.03, 0.07]]) {
    ball(face, r, white, [x, y, z]);
  }
  for (const s of [-1, 1]) ball(face, 0.045, white, [s * 0.045, -0.055, 0.165], [1.3, 0.7, 0.8]).rotation.z = s * -0.3;

  // The face: smiling squinty eyes, bushy white eyebrows, a pink nose, rosy cheeks
  for (const s of [-1, 1]) {
    ball(face, 0.022, eye, [s * 0.065, 0.035, 0.168], [1.2, 0.45, 0.5]);
    ball(face, 0.035, white, [s * 0.07, 0.085, 0.16], [1.4, 0.6, 0.7]).rotation.z = s * -0.2;
    ball(face, 0.03, blush, [s * 0.11, -0.015, 0.14], [1, 0.7, 0.5]);
  }
  ball(face, 0.035, blush, [0, -0.005, 0.19]);

  // The spring: two angles (side to side, and nodding), each with its speed
  const sway = { at: 0, speed: 0 }, nod = { at: 0, speed: 0 };
  let drive = 0, clock = 0; // how hard the music pushes (0 to 1), and the beat's clock (s)
  const swing = (spring, push, dt) => {
    spring.speed += (push - STIFF * spring.at - DAMP * spring.speed) * dt;
    spring.at = Math.min(Math.max(spring.at + spring.speed * dt, -MAX_TILT), MAX_TILT);
  };

  return {
    object,
    update(dt, { playing = false } = {}) {
      let left = Math.min(dt, 50); // a long pause (a hidden tab) doesn't fling the head
      while (left > 0) {
        const step = Math.min(STEP, left);
        left -= step;
        drive += ((playing ? 1 : 0) - drive) * (1 - Math.exp(-step / DRIVE_MS));
        if (drive < 1e-4 && !playing) drive = 0;
        clock += step / 1000;
        const beat = 2 * Math.PI * BEAT * clock;
        swing(sway, drive * SWAY * Math.sin(beat / 2), step / 1000);
        swing(nod, drive * NOD * Math.max(Math.sin(beat), 0), step / 1000); // a dip on every beat
      }
      if (!playing && drive === 0 && Math.abs(sway.at) + Math.abs(nod.at) + Math.abs(sway.speed) + Math.abs(nod.speed) < 1e-4) {
        sway.at = sway.speed = nod.at = nod.speed = 0; // at rest
      }
      neck.rotation.set(nod.at * 0.3, 0, sway.at * 0.3);
      head.rotation.set(nod.at, 0, sway.at);
    },
    dispose() {
      geometries.forEach((g) => g.dispose());
      materials.forEach((m) => m.dispose());
    },
  };
}
