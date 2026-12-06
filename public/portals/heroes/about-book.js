// The About Hero: a red book built in code (no model file), with ABOUT on its
// front cover. It flies in closed, then opens: on wide screens sideways (the
// cover swings over to the left), on phones upward like a notepad (the cover
// flips up over the top). Fully open it lies flat, and its pages look exactly like
// the HTML spread that takes over in the same spot (ADR 0003): same size, paper,
// border, spine (or fold) and hard shadow.
// Same contract as the Norte Hero (heroes/norte-3d.js), plus:
//
// createHero(THREE, { color }) returns
//   object         a Three.js group. Its units: the open book is BOX.size (100) wide,
//                  its middle (the spine, or the notepad's fold) at 0, 0 (x right, y up)
//   fit(slot)      shape it like the open book's slot: { width, height (px), upward,
//                  look, dpr }. look: the HTML spread's paper, border, radius, fold and
//                  shadow (read from its CSS by the scene). Returns the size (px) to
//                  give BOX for the open book to fill the slot (its width).
//   letterBounds() where the closed book sits (drawing units, y down); a method,
//                  as it depends on the shape fit() gave it
//   setGrow(g)     the opening: 0 = closed (centred), 1 = open and flat
//   setColor(c)    recolour the cover (the tuning panel's book colour)
//   dispose()

/** The Hero's box, in drawing units: its size and its middle ({ size, cx, cy }). */
export const BOX = { size: 100, cx: 0, cy: 0 };

// In the letter's spot it is turned a little round its upright axis, so its spine shows
export const TILT = { y: -0.35 };

/** It spins in (whole turns during its flight) and lands facing the visitor; it never spins once landed. */
export const LANDING = { faceFront: true, spinIn: 1 };

/** How long the book takes to open once it lands (ms); the scene's default is quicker. */
export const GROW_MS = 1250;

/** Unused by the book (its Enter control does not launch it); kept for the contract. */
export const ARROW_DIR = { x: 0, y: -1 };

const TITLE = 'ABOUT';
const clamp01 = (v) => Math.max(0, Math.min(1, v));
const lerp = (a, b, t) => a + (b - a) * t;
const easeInOut = (t) => (t < 0.5 ? 4 * t ** 3 : 1 - (-2 * t + 2) ** 3 / 2);
const hasCanvas = typeof document !== 'undefined';

export function createHero(THREE, { color }) {
  // In the scene's see-through pass, so it draws on top of the flat cards
  const look = { transparent: true, opacity: 1, depthWrite: true, depthTest: true };
  const cloth = new THREE.MeshStandardMaterial({ color: new THREE.Color(color), roughness: 0.55, ...look });
  const edges = new THREE.MeshStandardMaterial({ color: 0xf3ead2, roughness: 0.95, ...look }); // the pages' edges
  // Flat (unlit), so the open pages are exactly the HTML spread's colours. They win
  // over the cover and page block where they touch.
  const flat = (extra = {}) => new THREE.MeshBasicMaterial({ ...look, polygonOffset: true, polygonOffsetFactor: -1, polygonOffsetUnits: -4, ...extra });
  const leftPaper = flat({ color: 0xfffdf5 }), rightPaper = flat({ color: 0xfffdf5 });
  const label = flat({ depthWrite: false });
  const shadowMat = new THREE.MeshBasicMaterial({ color: 0x1d1a10, transparent: true, opacity: 0, depthWrite: false, depthTest: true });

  // object > squash (pressed flat in depth as it lands) > frame (turned for the notepad)
  //   > slide (keeps the closed book centred) > the book; the shadow sits in squash
  const group = new THREE.Group(), squash = new THREE.Group(), frame = new THREE.Group(), slide = new THREE.Group();
  group.add(squash);
  squash.add(frame);
  frame.add(slide);
  const hinge = new THREE.Group(); // the front cover turns round it
  let parts = []; // this shape's meshes, rebuilt by fit()
  let textures = [];
  let shape = null; // { PA: page across the hinge, AL: along it, B: page block, c: cover, upward }
  let grow = 0;

  const mesh = (geometry, material, order = 2) => {
    const m = new THREE.Mesh(geometry, material);
    m.renderOrder = order;
    parts.push(m);
    return m;
  };
  // A slab x0..x1 across, the full length along the hinge, z0..z1 deep, its corners
  // on the outer edge (x1) rounded by r
  function slab(x0, x1, y, z0, z1, r) {
    const s = new THREE.Shape();
    r = Math.max(0, Math.min(r, (x1 - x0) / 2, y));
    s.moveTo(x0, -y);
    s.lineTo(x1 - r, -y);
    if (r) s.quadraticCurveTo(x1, -y, x1, -y + r);
    s.lineTo(x1, y - r);
    if (r) s.quadraticCurveTo(x1, y, x1 - r, y);
    s.lineTo(x0, y);
    s.lineTo(x0, -y);
    const g = new THREE.ExtrudeGeometry(s, { depth: z1 - z0, bevelEnabled: false, curveSegments: 6 });
    g.translate(0, 0, z0);
    return g;
  }
  // A flat page or label lying on the book: w x h as seen once the book is upright
  // on screen (in the notepad the frame is turned, so it turns back)
  function sheet(w, h, material, x, z, facing) {
    const m = mesh(new THREE.PlaneGeometry(w, h), material, 2.01);
    m.position.set(x, 0, z);
    m.rotation.set(0, facing < 0 ? Math.PI : 0, shape.upward ? Math.PI / 2 : 0);
    return m;
  }

  function build(width, height, upward, style, dpr) {
    parts.forEach((m) => { m.removeFromParent(); m.geometry.dispose(); });
    parts = [];
    textures.forEach((t) => t.dispose());
    textures = [];
    const OW = BOX.size, OH = BOX.size * height / width, k = width / BOX.size; // k: px per unit
    // Across the hinge / along it: a page's width and height (notepad: its height and width)
    const PA = upward ? OH / 2 : OW / 2, AL = upward ? OW : OH;
    const B = 0.06 * Math.min(PA, AL), c = B * 0.18; // page block, cover board
    shape = { PA, AL, B, c, upward, OW, OH };
    const r = (style?.radius ?? 10) / k, lip = c * 0.9; // corner rounding; how far the covers overhang the pages
    frame.rotation.z = upward ? -Math.PI / 2 : 0; // local x (across the hinge) points down
    // Closed: the front cover on top (0..c), pages under it (-B..0), back cover
    // below; the spine joins them at the hinge (x = 0). Open: everything lies
    // behind the pages' plane (z = 0), so the pages are all that shows.
    slide.add(
      mesh(slab(0, PA, AL / 2, -B - c, -B, r), cloth), // back cover
      mesh(slab(0, c, AL / 2, -B, 0, 0), cloth), // spine
      mesh(slab(c, PA - lip, AL / 2 - lip, -B, 0, r - lip), edges), // the page block
      sheet(upward ? AL : PA, upward ? PA : AL, rightPaper, PA / 2, 0, 1), // right (bottom) page
      hinge,
    );
    hinge.add(
      mesh(slab(0, PA, AL / 2, 0, c, r), cloth), // front cover
      sheet(upward ? AL : PA, upward ? PA : AL, leftPaper, PA / 2, 0, -1), // its inside: the left (top) page
      sheet(upward ? AL : PA, upward ? PA : AL, label, PA / 2, c, 1), // ABOUT on its front
    );
    // The hard shadow of the open book, on the table under it
    const sh = style?.shadow ?? { x: 8, y: 8 };
    const shadow = mesh(new THREE.PlaneGeometry(OW, OH), shadowMat, 1.995);
    shadow.name = 'shadow';
    shadow.position.set(sh.x / k, -sh.y / k, -B - c - 0.05);
    squash.add(shadow);

    if (hasCanvas && style) paint(width, height, upward, style, Math.min(dpr || 1, 4096 / Math.max(width, height)));
    setGrow(grow, true);
  }

  // The open pages drawn like the HTML spread, and ABOUT on the cover
  function paint(w, h, upward, style, dpr) {
    const canvas = (cw, ch) => {
      const el = document.createElement('canvas');
      el.width = Math.ceil(cw * dpr); el.height = Math.ceil(ch * dpr);
      const ctx = el.getContext('2d');
      ctx.scale(el.width / cw, el.height / ch);
      return { el, ctx };
    };
    const texture = (el) => {
      const t = new THREE.CanvasTexture(el);
      t.colorSpace = THREE.SRGBColorSpace;
      t.minFilter = THREE.LinearFilter; // drawn at its size on screen: no blur from mipmaps
      t.generateMipmaps = false;
      textures.push(t);
      return t;
    };
    const rounded = (ctx, x, y, cw, ch, r) => { ctx.beginPath(); ctx.roundRect(x, y, cw, ch, Math.max(0, r)); };
    const { radius: r, border: b } = style;
    // The spread: paper, its border, and the spine (wide) or the notepad's fold
    const { el, ctx } = canvas(w, h);
    rounded(ctx, 0, 0, w, h, r);
    ctx.fillStyle = style.paper;
    ctx.fill();
    if (b) {
      rounded(ctx, b / 2, b / 2, w - b, h - b, r - b / 2);
      ctx.lineWidth = b;
      ctx.strokeStyle = style.borderColor;
      ctx.stroke();
    }
    // Drawn the way Chrome draws the spread's CSS line: snapped to whole device
    // pixels; dashed = dashes 3 widths long, evenly spread, a dash at each end
    const f = style.fold;
    if (f?.width) {
      const snap = (v) => Math.round(v * dpr) / dpr;
      ctx.fillStyle = f.color;
      const at = upward ? snap(h / 2) : snap(w / 2 - f.width / 2); // the fold sits under the middle line, the spine on it
      const from = b, len = (upward ? w : h) - 2 * b;
      let runs = [[0, len]];
      if (f.style === 'dashed' || f.style === 'dotted') {
        const dash = f.style === 'dashed' ? 3 * f.width : f.width, gap = f.style === 'dashed' ? 2 * f.width : f.width;
        const n = Math.max(1, Math.round((len + gap) / (dash + gap))), space = n > 1 ? (len - n * dash) / (n - 1) : 0;
        runs = Array.from({ length: n }, (_, i) => [i * (dash + space), dash]);
      }
      for (const [s, l] of runs) {
        const a = snap(from + s), z = snap(from + s + l);
        if (upward) ctx.fillRect(a, at, z - a, f.width);
        else ctx.fillRect(at, a, f.width, z - a);
      }
    }
    // Each page shows its half of the drawing
    const half = (mat, first) => {
      const t = texture(el);
      t.repeat.set(upward ? 1 : 0.5, upward ? 0.5 : 1);
      t.offset.set(upward || first ? 0 : 0.5, upward && first ? 0.5 : 0); // (texture y goes up)
      mat.map = t;
      mat.needsUpdate = true;
    };
    half(leftPaper, true);
    half(rightPaper, false);
    // The shadow: the spread's rounded shape, in the shadow's colour
    const s = canvas(w, h);
    rounded(s.ctx, 0, 0, w, h, r);
    s.ctx.fillStyle = style.shadow?.color ?? '#1d1a10';
    s.ctx.fill();
    shadowMat.map = texture(s.el);
    shadowMat.color.set(0xffffff);
    shadowMat.needsUpdate = true;
    // The cover: ABOUT in cream, with a dark drop like the word above the book, and
    // a thin cream frame stamped round the edge
    const [cw, ch] = upward ? [w, h / 2] : [w / 2, h];
    const cover = canvas(cw, ch);
    const cx = cover.ctx, m = Math.min(cw, ch) * 0.07;
    cx.strokeStyle = style.paper;
    cx.lineWidth = Math.max(1.5, m * 0.12);
    rounded(cx, m, m, cw - 2 * m, ch - 2 * m, Math.max(0, r - m / 2));
    cx.stroke();
    let size = ch * 0.3;
    cx.font = `800 ${size}px ${style.font}`;
    size *= Math.min(1, (cw - 4 * m) / cx.measureText(TITLE).width);
    cx.font = `800 ${size}px ${style.font}`;
    cx.textAlign = 'center';
    cx.textBaseline = 'middle';
    const drop = size * 0.06;
    cx.fillStyle = style.borderColor;
    cx.fillText(TITLE, cw / 2 - drop, ch / 2 + drop);
    cx.fillStyle = style.paper;
    cx.fillText(TITLE, cw / 2, ch / 2);
    label.map = texture(cover.el);
    label.needsUpdate = true;
  }

  let fitted = '';
  function fit({ width, height, upward = false, look: style, dpr = 1 }) {
    const key = JSON.stringify([width, height, upward, style, dpr]);
    if (key !== fitted) { fitted = key; build(width, height, upward, style, dpr); }
    return width;
  }

  function setGrow(g, force = false) {
    g = clamp01(g);
    if (g === grow && !force) return;
    grow = g;
    const open = easeInOut(g);
    hinge.rotation.y = -Math.PI * open; // the cover swings up toward the visitor and over
    slide.position.x = -shape.PA / 2 * (1 - open); // closed it sits centred, open the spine is
    // Landing, it presses flat: nothing behind the pages can peek out round them
    squash.scale.z = lerp(1, 0.002, easeInOut(clamp01((g - 0.8) / 0.2)));
    shadowMat.opacity = clamp01((g - 0.7) / 0.3) ** 2;
  }

  build(820, 420, false, null, 1);

  return {
    object: group,
    fit,
    setGrow,
    setColor: (c) => cloth.color.set(c),
    letterBounds() {
      const { PA, AL, upward } = shape;
      const [w, h] = upward ? [AL, PA] : [PA, AL];
      return { left: -w / 2, top: -h / 2, right: w / 2, bottom: h / 2 };
    },
    dispose() {
      parts.forEach((m) => m.geometry.dispose());
      textures.forEach((t) => t.dispose());
      [cloth, edges, leftPaper, rightPaper, label, shadowMat].forEach((m) => m.dispose());
    },
  };
}
