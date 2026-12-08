// The trimmed library copies (public/portals/vendor/, made by `npm run vendor`)
// hold only the parts the site uses. This fails if code uses a part that isn't
// in the copy: add its name to THREE_PARTS in scripts/vendor.js and re-run
// `npm run vendor`.
import { test, expect } from '@playwright/test';
import { readFileSync, readdirSync } from 'node:fs';
import { join, resolve } from 'node:path';

const PORTALS = resolve(import.meta.dirname, '..', 'public', 'portals');

// Every .js file of the homepage portals, except the vendored copies themselves
function sourceFiles(dir) {
  return readdirSync(dir, { withFileTypes: true }).flatMap((e) => {
    const path = join(dir, e.name);
    if (e.isDirectory()) return e.name === 'vendor' ? [] : sourceFiles(path);
    return e.name.endsWith('.js') ? [path] : [];
  });
}

test('every Three.js part the code uses is in the trimmed copy', () => {
  const used = new Set();
  for (const file of sourceFiles(PORTALS)) {
    for (const [, name] of readFileSync(file, 'utf8').matchAll(/\bTHREE\.([A-Za-z_$][\w$]*)/g)) used.add(name);
  }
  expect(used.size).toBeGreaterThan(10); // the scan found the code at all

  // The copy ends with one `export{x as Name, ...}` list
  const bundle = readFileSync(join(PORTALS, 'vendor', 'three.min.js'), 'utf8');
  const list = [...bundle.matchAll(/export\s*\{([^}]*)\}/g)].at(-1)?.[1] ?? '';
  const exported = new Set(list.split(',').map((s) => s.trim().split(/\s+as\s+/).at(-1)));

  const missing = [...used].filter((name) => !exported.has(name)).sort();
  expect(missing, 'add these to THREE_PARTS in scripts/vendor.js, then npm run vendor').toEqual([]);
});
