// Case Token: an event ticket, built in code (no model file). A thin pink card with
// a navy tear-off stub: round notches cut into the top and bottom edges where the two
// meet, a perforated line between them, and printing made of shapes (no text): a
// frame, a star and lines on the ticket, a barcode on the stub. Printed on both sides.
// Follows the 3D Token contract described in tokens/norte/compass.js.

const W = 0.94, H = 0.45; // the whole ticket
const DEPTH = 0.022, BEVEL = 0.005; // card thickness, and its soft edge
const PX = 0.2; // where the perforation runs (x)
const GAP = 0.012; // the slit along the perforation
const NOTCH = 0.05; // radius of the round notches
const CORNER = 0.035; // radius of the outer corners
const INK = 0.004; // how thick the printing stands

// Bash's colours
const NAVY = '#0E1632', MIST = '#C3D3EC', PINK = '#E0193F';

// One piece of the ticket, from x = -len to x = 0, with half-notches on its right
// edge (the notches' centres sit at x = GAP / 2, just past the edge)
function piece(THREE, len) {
  const h = H / 2, c = GAP / 2;
  const a = Math.acos(-c / NOTCH); // where a notch meets the edge
  const s = new THREE.Shape();
  s.moveTo(-len + CORNER, -h);
  s.lineTo(c - NOTCH, -h);
  s.absarc(c, -h, NOTCH, Math.PI, a, true); // bottom notch
  s.lineTo(0, h - NOTCH * Math.sin(a));
  s.absarc(c, h, NOTCH, -a, -Math.PI, true); // top notch
  s.lineTo(-len + CORNER, h);
  s.absarc(-len + CORNER, h - CORNER, CORNER, Math.PI / 2, Math.PI, false);
  s.lineTo(-len, -h + CORNER);
  s.absarc(-len + CORNER, -h + CORNER, CORNER, Math.PI, Math.PI * 1.5, false);
  return s;
}

const rect = (THREE, x0, y0, x1, y1) => {
  const s = new THREE.Shape();
  s.moveTo(x0, y0); s.lineTo(x1, y0); s.lineTo(x1, y1); s.lineTo(x0, y1);
  return s;
};

export function createToken(THREE) {
  const object = new THREE.Group();
  const geometries = [], materials = [];
  const keep = (g) => { geometries.push(g); return g; };
  const mat = (m) => { materials.push(m); return m; };

  const card = mat(new THREE.MeshPhysicalMaterial({ color: PINK, roughness: 0.45, clearcoat: 0.4, clearcoatRoughness: 0.3 }));
  const navy = mat(new THREE.MeshStandardMaterial({ color: NAVY, roughness: 0.6 }));
  const foil = mat(new THREE.MeshStandardMaterial({ color: MIST, metalness: 0.6, roughness: 0.3 }));

  const ticket = new THREE.Group();
  ticket.rotation.z = -0.12; // held at a slight angle
  object.add(ticket);

  // The card: two pieces (ticket and stub) facing each other across the slit
  const slab = (shape) => keep(new THREE.ExtrudeGeometry(shape, {
    depth: DEPTH, bevelEnabled: true, bevelThickness: BEVEL, bevelSize: BEVEL, bevelSegments: 2, curveSegments: 16,
  }).translate(0, 0, -DEPTH / 2));
  const main = new THREE.Mesh(slab(piece(THREE, PX - GAP / 2 + W / 2)), card);
  main.position.x = PX - GAP / 2;
  ticket.add(main);
  const stub = new THREE.Mesh(slab(piece(THREE, W / 2 - PX - GAP / 2)), navy);
  stub.scale.x = -1; // the same piece, mirrored: its notches face the ticket's
  stub.position.x = PX + GAP / 2;
  ticket.add(stub);

  // The perforation: little bridges across the slit, between the notches
  const bridge = keep(new THREE.BoxGeometry(GAP + 0.01, 0.014, DEPTH * 0.6));
  const reach = H / 2 - NOTCH - 0.02;
  for (let y = -reach; y <= reach + 1e-6; y += (2 * reach) / 7) {
    const b = new THREE.Mesh(bridge, card);
    b.position.set(PX, y, 0);
    ticket.add(b);
  }

  // The printing, on the front; a mirror copy goes on the back
  const print = new THREE.Group();
  const ink = (shape, material) => {
    print.add(new THREE.Mesh(keep(new THREE.ExtrudeGeometry(shape, { depth: INK, bevelEnabled: false })), material));
  };
  // A frame round the ticket's face
  const frame = rect(THREE, -0.44, -0.175, 0.14, 0.175);
  frame.holes.push(rect(THREE, -0.428, -0.163, 0.128, 0.163));
  ink(frame, navy);
  // A star, in foil
  const star = new THREE.Shape();
  for (let i = 0; i < 10; i++) {
    const t = Math.PI / 2 + (i * Math.PI) / 5, q = i % 2 ? 0.04 : 0.095;
    const x = -0.31 + Math.cos(t) * q, y = Math.sin(t) * q;
    i ? star.lineTo(x, y) : star.moveTo(x, y);
  }
  ink(star, foil);
  // "Text": a bold headline and two small lines
  ink(rect(THREE, -0.19, 0.035, 0.09, 0.095), navy);
  ink(rect(THREE, -0.19, -0.035, 0.06, -0.012), navy);
  ink(rect(THREE, -0.19, -0.095, 0.0, -0.072), navy);
  // The stub's barcode, in mist
  const bars = [0.012, 0.006, 0.018, 0.006, 0.01, 0.006, 0.014, 0.008, 0.006, 0.016, 0.006, 0.01];
  let y = -(bars.reduce((a, b) => a + b) + (bars.length - 1) * 0.012) / 2; // centred on the stub
  for (let i = 0; i < bars.length; i++) {
    ink(rect(THREE, 0.255, y, 0.425, y + bars[i]), foil);
    y += bars[i] + 0.012;
  }
  print.position.z = DEPTH / 2 + BEVEL;
  ticket.add(print);
  const back = new THREE.Group();
  back.add(print.clone());
  back.scale.z = -1;
  ticket.add(back);

  return {
    object,
    dispose() {
      geometries.forEach((g) => g.dispose());
      materials.forEach((m) => m.dispose());
    },
  };
}
