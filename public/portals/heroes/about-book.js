// The About Hero, stand-in: a closed red book (a box with cream page edges),
// built in code. Ticket 05 replaces it with the real book that opens.
// Same contract as the Norte Hero (heroes/norte-3d.js):
//
// createHero(THREE, { color }) returns
//   object       a Three.js group. Its units are a square box BOX.size wide
//                (x right, y up, the middle of the box at 0, 0)
//   setGrow(g)   the book opening; the stand-in stays closed
//   dispose()

// In drawing units (y down, like the screen)
const W = 70, H = 90, DEPTH = 16; // the closed book: width, height, thickness
const COVER = 2.5; // how far the cover sticks out past the pages

// Turned a little round its upright axis so its spine side shows
export const TILT = { y: -0.35 };

/** The Hero's box, in drawing units: its size and its middle ({ size, cx, cy }). */
export const BOX = { size: H * 1.08, cx: W / 2, cy: H / 2 };

/** Where the closed book sits, in drawing units (y down), to fit it over the letter. */
export const letterBounds = () => ({ left: 0, top: 0, right: W, bottom: H });

/** Unused by the book (its Enter control does not launch it); kept for the contract. */
export const ARROW_DIR = { x: 0, y: -1 };

export function createHero(THREE, { color }) {
  // In the scene's see-through pass, so it draws on top of the flat cards
  const look = { transparent: true, opacity: 1, depthWrite: true, depthTest: true };
  const cloth = new THREE.MeshStandardMaterial({ color: new THREE.Color(color), roughness: 0.6, ...look });
  const paper = new THREE.MeshStandardMaterial({ color: 0xfffdf5, roughness: 0.9, ...look });
  const coverGeo = new THREE.BoxGeometry(W, H, COVER);
  const pagesGeo = new THREE.BoxGeometry(W - COVER, H - 2 * COVER, DEPTH - 2 * COVER);

  const group = new THREE.Group();
  const front = new THREE.Mesh(coverGeo, cloth), back = new THREE.Mesh(coverGeo, cloth);
  front.position.z = (DEPTH - COVER) / 2;
  back.position.z = -(DEPTH - COVER) / 2;
  const spine = new THREE.Mesh(new THREE.BoxGeometry(COVER, H, DEPTH), cloth);
  spine.position.x = -(W - COVER) / 2;
  const pages = new THREE.Mesh(pagesGeo, paper);
  pages.position.x = COVER / 2;
  group.add(front, back, spine, pages);

  return {
    object: group,
    setGrow() {},
    dispose() {
      coverGeo.dispose(); pagesGeo.dispose(); spine.geometry.dispose();
      cloth.dispose(); paper.dispose();
    },
  };
}
