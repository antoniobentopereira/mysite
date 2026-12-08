// The Norte lever drawn as a real 3D arcade joystick (Three.js, built in code, no
// model file). It is only the look: the lever's HTML parts (lever.js) stay in place,
// see-through, so dragging, Enter / Space, the Tokens bumping into it and the
// compass aiming at its ball all work as before. This view follows the same tilt.
//
// It draws in its own small canvas, a bit bigger than the lever button (the ball
// swings out to the right, and the box's shadow falls on the card). Sizes are in
// the lever's own units (CSS px / --lv), with the button's bottom left at 0, 0.
// The camera is straight-on but a little above, so you see the panel's top.
import { buildStudio } from './scene.js';

const DEG = Math.PI / 180;
const MAX_TILT = 45 * DEG; // same as lever.js
const VIEW = 16 * DEG; // how far above the camera looks down from
// The lever button is 110 x 104 units; the canvas reaches past it on every side
const CANVAS = { left: -10, bottom: -14, width: 160, height: 130 };
// The cabinet: W wide, H tall, D deep, standing on the card (y = 0)
const W = 110, H = 30, D = 56;
// The stick: where the HTML stick turns (x) and where its ball sits (lever CSS),
// turned into the 3D pivot below the panel and the shaft length (see place())
const STICK_X = 69, PIVOT_DOM = 26, BALL_DOM = 91, BALL_R = 17;
// The spring when let go (like the old CSS cubic-bezier: quick, a little overshoot)
const SPRING = 260, DAMP = 15;

/**
 * Mount the 3D joystick in a lever button, with the 3D Reveal's own Three.js.
 * Returns { set(amount, held), destroy() }.
 */
export function mountJoystick(lever, THREE) {

  const css = getComputedStyle(lever);
  const accent = css.getPropertyValue('--reveal-accent').trim() || '#f2c200';
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');

  const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
  renderer.setClearColor(0x000000, 0);
  renderer.toneMapping = THREE.NeutralToneMapping; // film-like, but keeps the paint's real colours
  renderer.toneMappingExposure = 1.1;
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = THREE.PCFShadowMap;
  const canvas = renderer.domElement;
  canvas.className = 'lever-3d';
  canvas.setAttribute('aria-hidden', 'true');

  const scene = new THREE.Scene();
  const studio = buildStudio(THREE, renderer, accent);
  scene.environment = studio.texture;

  // Orthographic, so the joystick lines up with the HTML parts underneath: on
  // screen, x is world x, and up is y·cos(VIEW) − z·sin(VIEW)
  const lift = (D / 2) * Math.sin(VIEW); // the front bottom edge sits on the card
  const camera = new THREE.OrthographicCamera(
    CANVAS.left, CANVAS.left + CANVAS.width,
    CANVAS.bottom + CANVAS.height - lift, CANVAS.bottom - lift, 1, 2000);
  camera.position.set(0, 600 * Math.sin(VIEW), 600 * Math.cos(VIEW));
  camera.lookAt(0, 0, 0);

  const geometries = [], materials = [], textures = [];
  const keep = (g) => { geometries.push(g); return g; };
  const mat = (m) => { materials.push(m); return m; };
  const mesh = (parent, geometry, material, [x, y, z] = [0, 0, 0], shadow = true) => {
    const m = new THREE.Mesh(keep(geometry), material);
    m.position.set(x, y, z);
    m.castShadow = shadow;
    m.receiveShadow = true;
    parent.add(m);
    return m;
  };

  // ---------- Materials ----------
  // A fine grain for the panel's powder coat and the button plastic
  const grain = (() => {
    const c = document.createElement('canvas');
    c.width = c.height = 128;
    const g = c.getContext('2d'), img = g.createImageData(128, 128);
    for (let i = 0; i < img.data.length; i += 4) {
      const v = 110 + Math.random() * 60;
      img.data[i] = img.data[i + 1] = img.data[i + 2] = v;
      img.data[i + 3] = 255;
    }
    g.putImageData(img, 0, 0);
    const t = new THREE.CanvasTexture(c);
    t.wrapS = t.wrapT = THREE.RepeatWrapping;
    t.repeat.set(4, 2);
    textures.push(t);
    return t;
  })();
  const paint = mat(new THREE.MeshPhysicalMaterial({ color: accent, roughness: 0.38, clearcoat: 1, clearcoatRoughness: 0.12 }));
  const deck = mat(new THREE.MeshPhysicalMaterial({ color: '#141414', roughness: 0.72, metalness: 0.1, bumpMap: grain, bumpScale: 0.6, clearcoat: 0.15, clearcoatRoughness: 0.6 }));
  const chrome = mat(new THREE.MeshStandardMaterial({ color: '#ffffff', metalness: 1, roughness: 0.16, envMapIntensity: 2.2 }));
  const steel = mat(new THREE.MeshStandardMaterial({ color: '#b9bcc0', metalness: 1, roughness: 0.32 }));
  const blackGloss = mat(new THREE.MeshPhysicalMaterial({ color: '#0b0b0b', roughness: 0.22, clearcoat: 1, clearcoatRoughness: 0.08 }));
  const rubber = mat(new THREE.MeshStandardMaterial({ color: '#1a1a1a', roughness: 0.9 }));
  const ballPaint = mat(new THREE.MeshPhysicalMaterial({ color: '#d6232c', roughness: 0.18, clearcoat: 1, clearcoatRoughness: 0.03, specularIntensity: 0.7 }));
  const button = (color) => mat(new THREE.MeshPhysicalMaterial({ color, roughness: 0.28, clearcoat: 0.8, clearcoatRoughness: 0.15, sheen: 0.3, sheenColor: new THREE.Color(color) }));
  const plungerOrange = button('#f08a1c'), plungerRed = button('#d6232c');

  // ---------- The cabinet ----------
  // A rounded box: footprint shape (x, z) pushed up along y, with soft edges
  const roundedBox = (w, d, h, r, bevel) => {
    const s = new THREE.Shape(), x = -w / 2 + bevel, z = -d / 2 + bevel, iw = w - 2 * bevel, id = d - 2 * bevel;
    s.moveTo(x + r, z); s.lineTo(x + iw - r, z); s.quadraticCurveTo(x + iw, z, x + iw, z + r);
    s.lineTo(x + iw, z + id - r); s.quadraticCurveTo(x + iw, z + id, x + iw - r, z + id);
    s.lineTo(x + r, z + id); s.quadraticCurveTo(x, z + id, x, z + id - r);
    s.lineTo(x, z + r); s.quadraticCurveTo(x, z, x + r, z);
    const g = new THREE.ExtrudeGeometry(s, { depth: h - 2 * bevel, bevelEnabled: true, bevelSize: bevel, bevelThickness: bevel, bevelSegments: 5, curveSegments: 10 });
    g.rotateX(Math.PI / 2); // the shape lies flat, pushed downwards
    g.translate(0, h - bevel, 0); // its bottom at y = 0
    return g;
  };
  const cabinet = new THREE.Group();
  cabinet.position.x = W / 2;
  scene.add(cabinet);
  mesh(cabinet, roundedBox(W, D, H - 5, 6, 2.4), paint); // painted body
  mesh(cabinet, roundedBox(W - 1, D - 1, 5.6, 5.5, 1.3), deck, [0, H - 5.6, 0]); // black control panel on top
  // Chrome trim along the front, between the body and the panel (like T-molding)
  const trim = mesh(cabinet, new THREE.CylinderGeometry(0.9, 0.9, W - 12, 12), chrome, [0, H - 5.4, D / 2 - 0.4]);
  trim.rotation.z = Math.PI / 2;
  // Four rubber feet peeking out under it
  for (const fx of [-W / 2 + 10, W / 2 - 10]) for (const fz of [-D / 2 + 8, D / 2 - 8]) mesh(cabinet, new THREE.CylinderGeometry(3.2, 3.6, 1.4, 20), rubber, [fx, 0.7, fz]);
  // Four button-head screws in the panel's corners
  const screwGeo = keep(new THREE.SphereGeometry(1.5, 16, 8, 0, Math.PI * 2, 0, Math.PI / 2));
  const slotGeo = keep(new THREE.BoxGeometry(2.6, 0.5, 0.45));
  for (const sx of [-W / 2 + 6, W / 2 - 6]) for (const sz of [-D / 2 + 6, D / 2 - 6]) {
    const screw = mesh(cabinet, screwGeo, steel, [sx, H, sz], false);
    const slot = mesh(screw, slotGeo, rubber, [0, 1.25, 0], false);
    slot.rotation.y = Math.random() * Math.PI;
  }

  // Two arcade push buttons (where the old orange and red dots were)
  const bezelGeo = keep(new THREE.TorusGeometry(7.2, 1.4, 14, 40));
  const ringGeo = keep(new THREE.CylinderGeometry(8.4, 8.6, 0.8, 40));
  const plungerGeo = (() => {
    // A slightly dished top: a lathe profile (radius, height)
    const pts = [[6.3, -1.5], [6.3, 2.0], [6.1, 2.4], [5.2, 2.0], [3, 1.7], [0, 1.6]].map(([r, h]) => new THREE.Vector2(r, h));
    return keep(new THREE.LatheGeometry(pts, 40));
  })();
  [[20, plungerOrange], [40, plungerRed]].forEach(([bx, plunger]) => {
    const at = [bx - W / 2, H, 12];
    const b = new THREE.Group();
    b.position.set(...at);
    cabinet.add(b);
    mesh(b, ringGeo, blackGloss, [0, 0.4, 0]);
    const bezel = mesh(b, bezelGeo, plunger, [0, 1.2, 0]);
    bezel.rotation.x = Math.PI / 2;
    mesh(b, plungerGeo, plunger, [0, 0.6, 0]);
  });

  // ---------- The stick ----------
  // Where it pivots (inside the cabinet) and how long it is, so that its ball sits
  // where the HTML ball does, upright and tilted
  const cos = Math.cos(VIEW);
  const pivotY = (PIVOT_DOM - lift) / cos;
  const ballY = (BALL_DOM - lift) / cos;
  const length = ballY - pivotY;
  const pivot = new THREE.Group();
  pivot.position.set(STICK_X, pivotY, 0);
  scene.add(pivot);
  const shaftLen = length - BALL_R * 0.55;
  mesh(pivot, new THREE.CylinderGeometry(2.6, 2.6, shaftLen, 32), chrome, [0, shaftLen / 2, 0]);
  // A thin collar near the panel and the screw-on ball's black base
  mesh(pivot, new THREE.CylinderGeometry(3.6, 3.6, 2.2, 32), steel, [0, H - pivotY + 3.2, 0]);
  mesh(pivot, new THREE.CylinderGeometry(4.2, 5.4, 3.2, 32), blackGloss, [0, length - BALL_R * 0.86, 0]);
  mesh(pivot, new THREE.SphereGeometry(BALL_R, 64, 40), ballPaint, [0, length, 0]);

  // The dust washer: a glossy black disc on the panel, sliding with the shaft
  const washer = mesh(scene, new THREE.CylinderGeometry(13, 13, 0.7, 48), blackGloss, [STICK_X, H + 0.35, 0]);
  mesh(washer, new THREE.TorusGeometry(12.7, 0.45, 8, 48), blackGloss, [0, 0.2, 0]).rotation.x = Math.PI / 2;

  // ---------- Light ----------
  // From the top left and a little in front, like the card's own shadow: the stick
  // and ball throw a soft shadow across the panel to the right
  scene.add(new THREE.HemisphereLight('#fff6e6', '#3a2a10', 0.35));
  const sun = new THREE.DirectionalLight('#fff4e0', 2.2);
  sun.position.set(STICK_X - 70, 150, 80);
  sun.target.position.set(STICK_X, H, 0);
  sun.castShadow = true;
  sun.shadow.mapSize.set(1024, 1024);
  sun.shadow.radius = 5;
  sun.shadow.bias = -0.0004;
  sun.shadow.normalBias = 0.4;
  Object.assign(sun.shadow.camera, { left: -110, right: 110, top: 110, bottom: -110, near: 10, far: 400 });
  scene.add(sun, sun.target);

  // The contact shadow on the card, right in front of the cabinet (soft, darkest at the edge)
  const contact = (() => {
    const c = document.createElement('canvas');
    c.width = c.height = 64;
    const g = c.getContext('2d'), down = g.createLinearGradient(0, 0, 0, 64);
    down.addColorStop(0, 'rgba(0,0,0,0.5)');
    down.addColorStop(0.25, 'rgba(0,0,0,0.2)');
    down.addColorStop(1, 'rgba(0,0,0,0)');
    g.fillStyle = down;
    g.fillRect(0, 0, 64, 64);
    // fade out at both ends too (the feet are rounded)
    g.globalCompositeOperation = 'destination-in';
    const across = g.createLinearGradient(0, 0, 64, 0);
    across.addColorStop(0, 'rgba(0,0,0,0)');
    across.addColorStop(0.08, 'rgba(0,0,0,1)');
    across.addColorStop(0.92, 'rgba(0,0,0,1)');
    across.addColorStop(1, 'rgba(0,0,0,0)');
    g.fillStyle = across;
    g.fillRect(0, 0, 64, 64);
    const t = new THREE.CanvasTexture(c);
    textures.push(t);
    return t;
  })();
  const floor = mesh(scene, new THREE.PlaneGeometry(W + 4, 16), mat(new THREE.MeshBasicMaterial({ map: contact, transparent: true, depthWrite: false })), [W / 2, 0.05, D / 2 + 8], false);
  floor.rotation.x = -Math.PI / 2;
  floor.receiveShadow = false;

  // ---------- Size and drawing ----------
  lever.prepend(canvas);
  function resize() {
    const w = canvas.clientWidth, h = canvas.clientHeight;
    if (!w || !h) return;
    // Phones (touch screens): fewer pixels, cheaper frames. Edge smoothing stays
    // on: the joystick is small, so it costs little and its edges stay clean.
    renderer.setPixelRatio(Math.min(devicePixelRatio, matchMedia('(pointer: coarse)').matches ? 1.5 : 2));
    renderer.setSize(w, h, false);
    draw();
  }
  const sizer = new ResizeObserver(resize);
  sizer.observe(canvas);

  let angle = 0, speed = 0, target = 0, held = false, frame = 0, last = 0;
  function pose() {
    pivot.rotation.z = -angle; // tilted to the right, seen from the front
    washer.position.x = STICK_X + (H - pivotY) * Math.tan(angle) * 0.9;
  }
  function draw() {
    pose();
    renderer.render(scene, camera);
    lever.classList.add('has-3d'); // drawn: the CSS lever steps aside
  }
  // Springs back (and settles) when not held; follows the hand while held
  function tick(now) {
    const dt = Math.min((now - last) / 1000, 1 / 30);
    last = now;
    speed += (SPRING * (target - angle) - DAMP * speed) * dt;
    angle += speed * dt;
    const still = Math.abs(target - angle) < 0.0005 && Math.abs(speed) < 0.002;
    if (still) angle = target;
    draw();
    frame = still ? 0 : requestAnimationFrame(tick);
  }
  resize();

  return {
    /** amount: 0 upright … 1 fully pushed; held: the visitor is dragging it */
    set(amount, isHeld) {
      target = amount * MAX_TILT;
      held = isHeld;
      if (held || reduced.matches) {
        cancelAnimationFrame(frame); frame = 0;
        angle = target; speed = 0;
        draw();
      } else if (!frame) {
        last = performance.now();
        frame = requestAnimationFrame(tick);
      }
    },
    destroy() {
      cancelAnimationFrame(frame);
      sizer.disconnect();
      canvas.remove();
      lever.classList.remove('has-3d');
      geometries.forEach((g) => g.dispose());
      materials.forEach((m) => m.dispose());
      textures.forEach((t) => t.dispose());
      studio.dispose();
      renderer.dispose();
      renderer.forceContextLoss();
    },
  };
}
