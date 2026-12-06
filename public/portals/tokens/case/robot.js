// Case Token: a friendly AI agent robot, built in code (no model file). A pale
// mist head with a navy face screen, two glowing blue eyes, a pink smile and
// cheeks, and an antenna with a pink ball. A small blue body with a pink AI
// sparkle on its chest, one arm down and one waving hello.
// Follows the 3D Token contract described in tokens/norte/compass.js.

// Bash's colours
const NAVY = '#0E1632', MIST = '#C3D3EC', PINK = '#E0193F', BLUE = '#4C97DE';

export function createToken(THREE) {
  const object = new THREE.Group();
  const robot = new THREE.Group();
  robot.position.x = -0.028; // the waving arm reaches further out: shift so the whole robot sits centred
  object.add(robot);
  const geometries = [], materials = [];
  const keep = (g) => { geometries.push(g); return g; };
  const mat = (m) => { materials.push(m); return m; };
  const add = (parent, geometry, material, [x, y, z] = [0, 0, 0]) => {
    const m = new THREE.Mesh(keep(geometry), material);
    m.position.set(x, y, z);
    parent.add(m);
    return m;
  };

  // A rounded box: a rounded rectangle pushed out in depth, soft edges all round.
  // w, h, d are its full outer size.
  const roundedBox = (w, h, d, r, bevel) => {
    const iw = w - 2 * bevel, ih = h - 2 * bevel, rr = Math.min(r, iw / 2, ih / 2);
    const s = new THREE.Shape();
    s.moveTo(-iw / 2 + rr, -ih / 2);
    s.lineTo(iw / 2 - rr, -ih / 2); s.quadraticCurveTo(iw / 2, -ih / 2, iw / 2, -ih / 2 + rr);
    s.lineTo(iw / 2, ih / 2 - rr); s.quadraticCurveTo(iw / 2, ih / 2, iw / 2 - rr, ih / 2);
    s.lineTo(-iw / 2 + rr, ih / 2); s.quadraticCurveTo(-iw / 2, ih / 2, -iw / 2, ih / 2 - rr);
    s.lineTo(-iw / 2, -ih / 2 + rr); s.quadraticCurveTo(-iw / 2, -ih / 2, -iw / 2 + rr, -ih / 2);
    const g = new THREE.ExtrudeGeometry(s, {
      depth: d - 2 * bevel, bevelEnabled: true, bevelThickness: bevel, bevelSize: bevel, bevelSegments: 4, curveSegments: 6,
    });
    g.translate(0, 0, -(d - 2 * bevel) / 2); // centred in depth
    return g;
  };

  const shell = mat(new THREE.MeshPhysicalMaterial({ color: MIST, roughness: 0.35, clearcoat: 0.8, clearcoatRoughness: 0.15 }));
  const suit = mat(new THREE.MeshPhysicalMaterial({ color: BLUE, roughness: 0.35, clearcoat: 0.8, clearcoatRoughness: 0.15 }));
  const screen = mat(new THREE.MeshPhysicalMaterial({ color: NAVY, roughness: 0.15, clearcoat: 1, clearcoatRoughness: 0.05 }));
  const dark = mat(new THREE.MeshStandardMaterial({ color: NAVY, roughness: 0.6 }));
  const pink = mat(new THREE.MeshStandardMaterial({ color: PINK, roughness: 0.4 }));
  const glowBlue = mat(new THREE.MeshStandardMaterial({ color: '#8fd0ff', emissive: BLUE, emissiveIntensity: 1.2, roughness: 0.3 }));
  const glowPink = mat(new THREE.MeshStandardMaterial({ color: PINK, emissive: PINK, emissiveIntensity: 0.8, roughness: 0.4 }));

  // Head: spans y -0.10 to 0.30, front at z 0.18
  const HEAD_Y = 0.1, HEAD_FRONT = 0.18;
  add(robot, roundedBox(0.56, 0.4, 0.36, 0.08, 0.04), shell, [0, HEAD_Y, 0]);
  add(robot, roundedBox(0.44, 0.28, 0.03, 0.07, 0.01), screen, [0, HEAD_Y, HEAD_FRONT]);

  // Eyes: soft upright ovals that glow
  for (const x of [-0.095, 0.095]) {
    const eye = add(robot, new THREE.SphereGeometry(0.042, 24, 16), glowBlue, [x, HEAD_Y + 0.04, HEAD_FRONT + 0.012]);
    eye.scale.set(1, 1.3, 0.35);
  }
  // Smile: the bottom half of a ring
  const smile = add(robot, new THREE.TorusGeometry(0.06, 0.013, 8, 24, Math.PI), glowPink, [0, HEAD_Y - 0.02, HEAD_FRONT + 0.016]);
  smile.rotation.z = Math.PI;
  // Rosy cheeks
  for (const x of [-0.16, 0.16]) {
    add(robot, new THREE.CircleGeometry(0.026, 20), pink, [x, HEAD_Y - 0.035, HEAD_FRONT + 0.017]);
  }

  // Ears: little pink bolts on each side
  for (const side of [-1, 1]) {
    const ear = add(robot, new THREE.CylinderGeometry(0.055, 0.055, 0.05, 24), pink, [side * 0.29, HEAD_Y, 0]);
    ear.rotation.z = Math.PI / 2;
  }

  // Antenna: a thin stalk with a pink ball (top of the whole Token)
  add(robot, new THREE.CylinderGeometry(0.012, 0.012, 0.1, 12), dark, [0, 0.35, 0]);
  add(robot, new THREE.SphereGeometry(0.042, 20, 14), glowPink, [0, 0.43, 0]);

  // Neck and body: body spans y -0.42 to -0.14
  add(robot, new THREE.CylinderGeometry(0.07, 0.08, 0.05, 20), dark, [0, -0.12, 0]);
  const BODY_Y = -0.28, BODY_FRONT = 0.13;
  add(robot, roundedBox(0.38, 0.28, 0.26, 0.07, 0.035), suit, [0, BODY_Y, 0]);

  // The AI sparkle on its chest: a four-pointed star
  const star = new THREE.Shape();
  for (let i = 0; i < 8; i++) {
    const a = Math.PI / 2 + (i * Math.PI) / 4, r = i % 2 ? 0.022 : 0.065;
    const [x, y] = [Math.cos(a) * r, Math.sin(a) * r];
    if (i === 0) star.moveTo(x, y); else star.lineTo(x, y);
  }
  add(robot, new THREE.ExtrudeGeometry(star, { depth: 0.012, bevelEnabled: true, bevelThickness: 0.005, bevelSize: 0.005, bevelSegments: 2 }), glowPink, [0, BODY_Y + 0.01, BODY_FRONT]);

  // Arms: each hangs from its shoulder (a pivot), a stubby arm and a round hand.
  // The left one rests, the right one waves hello.
  const armGeometry = keep(new THREE.CylinderGeometry(0.035, 0.035, 0.15, 16));
  armGeometry.translate(0, -0.075, 0); // from the shoulder down
  const handGeometry = keep(new THREE.SphereGeometry(0.05, 20, 14));
  for (const [side, angle] of [[-1, -0.35], [1, 2.45]]) {
    const shoulder = new THREE.Group();
    shoulder.position.set(side * 0.2, -0.19, 0);
    shoulder.rotation.z = angle;
    shoulder.add(new THREE.Mesh(armGeometry, dark));
    const hand = new THREE.Mesh(handGeometry, shell);
    hand.position.y = -0.19;
    shoulder.add(hand);
    robot.add(shoulder);
  }

  // Feet: two navy stubs under the body (bottom of the whole Token)
  for (const x of [-0.09, 0.09]) {
    add(robot, roundedBox(0.11, 0.06, 0.14, 0.02, 0.012), dark, [x, -0.45, 0.01]);
  }

  return {
    object,
    dispose() {
      geometries.forEach((g) => g.dispose());
      materials.forEach((m) => m.dispose());
    },
  };
}
