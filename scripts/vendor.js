// Makes the vendored library copies in public/portals/vendor/ (ADR 0001, 0002).
// Run with: npm run vendor   (dev-only; visitors only ever get the output files)
//
// - three.js: a trimmed, minified copy with only the parts the Reveal uses
//   (the full Three.js is ~2 MB). Add a name to THREE_PARTS when the scene needs more.
// - matter.js: Matter.js's own minified file, copied as is.
import { build } from 'esbuild';
import { copyFile, mkdir } from 'node:fs/promises';
import { resolve } from 'node:path';

const ROOT = resolve(import.meta.dirname, '..');
const OUT = resolve(ROOT, 'public', 'portals', 'vendor');
const THREE_PARTS = [
  'WebGLRenderer', 'Scene', 'PerspectiveCamera', 'Group', 'Mesh',
  'PlaneGeometry', 'CircleGeometry', 'MeshBasicMaterial', 'CanvasTexture', 'SRGBColorSpace', 'Color',
  // The 3D Hero (and later the 3D Tokens): solid shapes with soft, realistic light
  'Shape', 'ExtrudeGeometry', 'MeshStandardMaterial', 'HemisphereLight', 'DirectionalLight', 'Vector2', 'Vector3',
  // Glossy car paint (clear coat) reflecting a small studio built in code; seams and rivets
  'MeshPhysicalMaterial', 'PMREMGenerator', 'BoxGeometry', 'SphereGeometry', 'BackSide',
  // 3D Tokens: coins and the compass case (cylinders), rims and rings (tori)
  'CylinderGeometry', 'TorusGeometry',
  // The rocket's smooth body: a profile turned round its axis
  'LatheGeometry',
  // The About book: its open pages drawn at their size on screen, crisp (no mipmaps)
  'LinearFilter',
  // The tennis ball's curved seam: a tube along a smooth closed curve
  'TubeGeometry', 'CatmullRomCurve3',
  // The Djavan vinyl's sleeve: the real album covers as image textures
  'Texture',
  // The Case's heading: letter outlines (with holes, like the e) turned into solid shapes
  'ShapePath',
  // The disco ball's mirror tiles: hundreds of little flat tiles built as one shape
  'BufferGeometry', 'Float32BufferAttribute',
  // The Norte lever as a 3D arcade joystick: a straight-on camera that lines up
  // with the HTML lever, film-like light, soft shadows, a tiled grain texture
  'OrthographicCamera', 'NeutralToneMapping', 'PCFShadowMap', 'RepeatWrapping',
];

await mkdir(OUT, { recursive: true });
await build({
  stdin: { contents: `export { ${THREE_PARTS.join(', ')} } from 'three';`, resolveDir: ROOT },
  bundle: true,
  minify: true,
  format: 'esm',
  target: 'es2020',
  legalComments: 'eof', // keeps Three.js's MIT licence line in the file
  outfile: resolve(OUT, 'three.min.js'),
});
await copyFile(resolve(ROOT, 'node_modules/matter-js/build/matter.min.js'), resolve(OUT, 'matter.min.js'));
console.log('Vendored three.min.js and matter.min.js into public/portals/vendor/');
